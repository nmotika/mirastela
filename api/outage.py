"""Recovery after an API outage (e.g. an invalid API key): free summaries that went out empty and paid
reports that failed are made again and sent.

  python outage.py count SINCE      what is affected since SINCE (ISO date, e.g. 2026-11-30)
  python outage.py fix SINCE        rebuild failed reports, then resend the summaries
"""
from __future__ import annotations

import json
import sys

import app


def empty_leads(since: str) -> list[tuple[str, str]]:
    """Latest lead per address since SINCE whose summary has no paragraphs (or none at all)."""
    with app.db() as con:
        rows = con.execute("select token, lower(email), summary from leads where created >= ? and token is not null order by created desc",
                           (since,)).fetchall()
    out, seen = [], set()
    for token, email, summ in rows:
        if email in seen:
            continue
        seen.add(email)
        paras = (json.loads(summ) if summ else {}).get("paragraphs") or []
        if not paras:
            out.append((token, email))
    return out


def failed_items(since: str) -> list[tuple[str, str, str, int]]:
    with app.db() as con:
        return con.execute("""select i.token, i.product, lower(o.email), o.paid from items i join orders o on o.token=i.token
                              where i.created >= ? and i.status in ('error', 'pending') order by i.created""", (since,)).fetchall()


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else "count"
    since = sys.argv[2] if len(sys.argv) > 2 else "2026-11-30"
    leads, items = empty_leads(since), failed_items(since)
    print(f"since {since}: {len(items)} reports failed or stuck, {len(leads)} summaries empty")
    for token, product, email, paid in items:
        print(f"  report {product:<9} {email[:2]}***@{email.split('@')[-1]}  {'paid' if paid else 'not paid / free code'}")
    if cmd != "fix":
        return
    for token, product, email, _ in items:
        app._build(token, product)  # sends the "report ready" e-mail when it succeeds
        with app.db() as con:
            st = con.execute("select status from items where token=? and product=?", (token, product)).fetchone()[0]
        print("report", product, token[:6], st, flush=True)
    sent = 0
    for token, email in leads:
        try:
            app._send_summary(token)
            sent += 1
        except Exception as e:
            print("summary", token[:6], "error", repr(e)[:200], flush=True)
    print("summaries sent:", sent)


if __name__ == "__main__":
    main()
