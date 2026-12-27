import { memo } from "react";
import { HighlightSearchWrapper } from "react-highlight-search";
import { Link } from "react-router";
import "./helpArticle.css";

/**
 * Article the search works in, has to be inside HighlightSearchProvider.
 * Static text with different markup: phrases split by bold text and links, accents, dates, a table and code.
 */
const HelpArticleComponent = () => (
  <HighlightSearchWrapper as="article" className="help-article">
    <h3>Invoices, refunds and payouts</h3>
    <p>
      This article gives an overview of how money moves from a customer to a
      merchant. We follow Café Aurora, a small café in Zürich, through its first
      month with us: the first invoice, one refund and the first payout.
    </p>

    <h4>Send an invoice</h4>
    <p>
      Open the merchant, choose <b>New</b> invoice and add the customer. José,
      the owner of the café, sends most of his invoices to offices nearby. Before
      an invoice goes out, preview it: the preview shows exactly what the
      customer will see. To view it later, open the <b>Invoices</b> list.
    </p>
    <ul>
      <li>A draft can be edited and deleted at any time.</li>
      <li>A sent invoice can&apos;t be edited, but you can void it.</li>
      <li>
        An invoice gets the status PAID when the whole amount is paid. Partly
        paid invoices stay open.
      </li>
    </ul>

    <h4>Invoices in the first month</h4>
    <div className="help-table">
      <table>
        <thead>
          <tr>
            <th>Number</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>INV-1041</td>
            <td>Müller Architects</td>
            <td>2026-09-03</td>
            <td>PAID</td>
          </tr>
          <tr>
            <td>INV-1042</td>
            <td>São Paulo Coffee Import</td>
            <td>2026-09-11</td>
            <td>PAID</td>
          </tr>
          <tr>
            <td>INV-1043</td>
            <td>Kraków Design Week</td>
            <td>2026-09-18</td>
            <td>Refunded</td>
          </tr>
          <tr>
            <td>INV-1044</td>
            <td>Hôtel du Lac</td>
            <td>2026-09-27</td>
            <td>Open</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h4>Refund a payment</h4>
    <p>
      Kraków Design Week cancelled its order on 2026-09-21, so José made a full
      refund. Open the transaction and choose <b>Refund</b> transaction. You can
      refund the whole amount or a part of it. The customer gets the money in 3
      to 5 days, and the refund is taken from the next payout.
    </p>
    <p>
      To avoid a refund, void the transaction on the same day: a voided payment
      never leaves the bank of the customer. Refunds above the daily limit are
      sent for review, and a manager has to approve them.
    </p>

    <h4>Get a payout</h4>
    <p>
      Payouts are sent every Monday. The first one is held for a review of the
      merchant and takes up to 7 days. Café Aurora got its first payout on
      2026-09-14, and the next one on 2026-09-21.
    </p>
    <p>
      A payout is the sum of all paid invoices minus refunds and fees. You can
      compare it with your bank statement in <b>Export</b> reports, if your
      account is allowed to <Link to="/api-permissions">export reports</Link>.
    </p>

    <h4>Do the same with the API</h4>
    <p>
      Everything above is available in the API too. This request makes a partial
      refund of one invoice:
    </p>
    <pre>
      <code>{`POST /v1/refunds
{
  "invoice": "INV-1043",
  "amount": 45.00,
  "reason": "order cancelled",
  "date": "2026-09-21"
}`}</code>
    </pre>
    <p>
      The answer contains the <code>id</code> of the refund. Use it to view the
      refund or to check which payout it was taken from.
    </p>

    <h4>Get notified</h4>
    <p>
      We can send an email about every paid invoice, refund and payout. Choose
      what you want to receive in <Link to="/user-settings">User Settings</Link>
      , on the General tab.
    </p>
  </HighlightSearchWrapper>
);

const HelpArticle = memo(HelpArticleComponent);

export { HelpArticle };
