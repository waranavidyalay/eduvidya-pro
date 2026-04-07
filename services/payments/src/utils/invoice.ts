import puppeteer from 'puppeteer';
import { InvoiceData, InvoiceItem } from '../types/payment.types';
import { uploadToS3 } from './s3';
import { logPayment } from './logger';
import config from '../config';

export async function generateInvoicePdf(invoiceData: InvoiceData): Promise<Buffer> {
  const html = generateInvoiceHtml(invoiceData);

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '20mm', bottom: '20mm', left: '15mm', right: '15mm' },
    });

    await browser.close();
    return Buffer.from(pdfBuffer);
  } catch (error) {
    if (browser) await browser.close();
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to generate invoice PDF', { error: errorMessage });
    throw error;
  }
}

export async function generateAndUploadInvoice(
  invoiceData: InvoiceData,
  fileName?: string
): Promise<string> {
  const pdfBuffer = await generateInvoicePdf(invoiceData);
  const key = fileName || `invoices/${invoiceData.invoiceNumber}.pdf`;

  const url = await uploadToS3({
    Key: key,
    Body: pdfBuffer,
    ContentType: 'application/pdf',
  });

  return url;
}

function generateInvoiceHtml(data: InvoiceData): string {
  const formatCurrency = (amount: number) =>
    (amount / 100).toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

  const itemsHtml = data.items
    .map(
      (item) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #E5E7EB;">${item.description}</td>
        <td style="padding: 12px; border-bottom: 1px solid #E5E7EB; text-align: center;">${item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #E5E7EB; text-align: right;">${formatCurrency(item.unitPrice)}</td>
        <td style="padding: 12px; border-bottom: 1px solid #E5E7EB; text-align: right;">${formatCurrency(item.amount)}</td>
      </tr>
    `
    )
    .join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Invoice ${data.invoiceNumber}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-size: 14px;
          line-height: 1.6;
          color: #1F2937;
        }
        .invoice-header {
          background: linear-gradient(135deg, #1B3A6B 0%, #2E5A9B 100%);
          color: white;
          padding: 30px;
          text-align: center;
        }
        .invoice-header h1 {
          font-size: 32px;
          margin-bottom: 5px;
        }
        .invoice-header p {
          opacity: 0.9;
          font-size: 14px;
        }
        .invoice-meta {
          display: flex;
          justify-content: space-between;
          padding: 20px 30px;
          background: #F3F4F6;
          border-bottom: 1px solid #E5E7EB;
        }
        .invoice-meta > div {
          flex: 1;
        }
        .invoice-meta h3 {
          font-size: 12px;
          text-transform: uppercase;
          color: #6B7280;
          margin-bottom: 8px;
          letter-spacing: 0.5px;
        }
        .invoice-meta p {
          margin-bottom: 4px;
        }
        .invoice-table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
        }
        .invoice-table th {
          background: #1B3A6B;
          color: white;
          padding: 12px;
          text-align: left;
          font-weight: 600;
        }
        .invoice-table th:nth-child(2),
        .invoice-table th:nth-child(3),
        .invoice-table th:nth-child(4) {
          text-align: right;
        }
        .invoice-table th:nth-child(2) {
          text-align: center;
        }
        .invoice-summary {
          margin-top: 20px;
          text-align: right;
        }
        .invoice-summary table {
          margin-left: auto;
          border-collapse: collapse;
        }
        .invoice-summary td {
          padding: 8px 16px;
        }
        .invoice-summary .total-row {
          background: #1B3A6B;
          color: white;
          font-weight: bold;
          font-size: 16px;
        }
        .invoice-summary .total-row td {
          padding: 12px 16px;
        }
        .invoice-footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 2px solid #E5E7EB;
          text-align: center;
          font-size: 12px;
          color: #6B7280;
        }
        .gst-note {
          margin-top: 20px;
          padding: 15px;
          background: #FEF3C7;
          border-left: 4px solid #D97706;
          font-size: 12px;
        }
        .qr-code {
          margin-top: 20px;
          text-align: center;
        }
        .qr-code img {
          width: 120px;
          height: 120px;
        }
        .qr-code p {
          font-size: 10px;
          color: #6B7280;
          margin-top: 5px;
        }
        .company-details {
          text-align: left;
        }
        .customer-details {
          text-align: right;
        }
        @page {
          size: A4;
          margin: 0;
        }
      </style>
    </head>
    <body>
      <div class="invoice-header">
        <h1>${config.PLATFORM_NAME}</h1>
        <p>Online Education Platform</p>
      </div>
      
      <div class="invoice-meta">
        <div class="company-details">
          <h3>From</h3>
          <p><strong>${config.PLATFORM_NAME}</strong></p>
          <p>${config.PLATFORM_ADDRESS}</p>
          <p>Email: ${config.PLATFORM_EMAIL}</p>
          <p>Phone: ${config.PLATFORM_PHONE}</p>
        </div>
        <div class="customer-details">
          <h3>Bill To</h3>
          <p><strong>${data.customerName}</strong></p>
          <p>${data.customerEmail}</p>
          <p>${data.customerPhone}</p>
          ${data.customerAddress ? `<p>${data.customerAddress}</p>` : ''}
          ${data.gstNumber ? `<p>GST: ${data.gstNumber}</p>` : ''}
        </div>
      </div>
      
      <div style="padding: 0 30px;">
        <div style="text-align: center; margin: 20px 0;">
          <h2 style="font-size: 20px; color: #1B3A6B;">INVOICE</h2>
          <p style="font-size: 18px; font-weight: bold; color: #1B3A6B;">${data.invoiceNumber}</p>
          <p style="color: #6B7280;">Date: ${data.invoiceDate}</p>
        </div>
        
        <table class="invoice-table">
          <thead>
            <tr>
              <th style="width: 50%;">Description</th>
              <th style="width: 15%;">Qty</th>
              <th style="width: 17%;">Unit Price</th>
              <th style="width: 18%;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
        
        <div class="invoice-summary">
          <table>
            <tr>
              <td>Subtotal:</td>
              <td style="text-align: right;">${formatCurrency(data.subtotal)}</td>
            </tr>
            <tr>
              <td>GST (${data.gstPercent}%):</td>
              <td style="text-align: right;">${formatCurrency(data.gstAmount)}</td>
            </tr>
            <tr class="total-row">
              <td>Total:</td>
              <td style="text-align: right;">${formatCurrency(data.total)}</td>
            </tr>
          </table>
        </div>
        
        <div class="gst-note">
          <strong>GST Details:</strong><br>
          This invoice includes ${data.gstPercent}% Goods and Services Tax as per Indian GST regulations.<br>
          Transaction ID: ${data.transactionId}<br>
          Order ID: ${data.orderId}
        </div>
        
        <div class="qr-code">
          <p style="font-size: 11px; color: #6B7280; margin-bottom: 5px;">Scan to verify</p>
        </div>
      </div>
      
      <div class="invoice-footer">
        <p>Thank you for choosing ${config.PLATFORM_NAME}!</p>
        <p style="margin-top: 5px;">For any queries, contact us at ${config.PLATFORM_EMAIL}</p>
        <p style="margin-top: 5px;">This is a computer-generated invoice. No signature required.</p>
      </div>
    </body>
    </html>
  `;
}

export function generateInvoiceNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  return `EDU-${year}-${month}-${random}`;
}
