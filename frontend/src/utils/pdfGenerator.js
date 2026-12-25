import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import dayjs from "dayjs";

const formatCurrency = (amount, { showSign = false, forceMinus = false } = {}) => {
  const num = Number(amount) || 0;
  const formatted = Math.abs(num).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (num === 0) return `Rs. ${formatted}`;
  if (forceMinus || num < 0) return `- Rs. ${formatted}`;
  if (showSign && num > 0) return `+ Rs. ${formatted}`;
  return `Rs. ${formatted}`;
};

/**
 * Generate and download an executive-grade, professional PDF transaction report.
 * @param {Array} transactions List of transaction objects
 * @param {Object} options Metadata options like userName, reportTitle, summaryStats
 */
export const downloadTransactionsPDF = (transactions = [], options = {}) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const {
    userName = "Valued User",
    reportTitle = "Financial Statement of Accounts",
    summaryStats = null,
  } = options;

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2; // 182mm
  const totalPagesPlaceholder = "{total_pages_count_string}";

  // Palette
  const headerBg = [15, 23, 42]; // Slate 900
  const accentEmerald = [16, 185, 129]; // Emerald 500
  const slate800 = [30, 41, 59];
  const slate600 = [71, 85, 105];
  const slate500 = [100, 116, 139];
  const slate400 = [148, 163, 184];
  const slate300 = [203, 213, 225];
  const slate50 = [248, 250, 252];
  const borderColor = [226, 232, 240]; // Slate 200

  // 1. Top Executive Header Banner
  doc.setFillColor(...headerBg);
  doc.rect(0, 0, pageWidth, 32, "F");
  doc.setFillColor(...accentEmerald);
  doc.rect(0, 32, pageWidth, 1.5, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("EXPENSE TRACKER", marginX, 14.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...slate300);
  doc.text("STATEMENT OF ACCOUNTS & FINANCIAL TRANSACTIONS", marginX, 21.5);

  doc.setFontSize(8);
  doc.setTextColor(...slate400);
  const refId = `EXP-${dayjs().format("YYYYMMDD")}-${Math.floor(1000 + Math.random() * 9000)}`;
  doc.text(`DATE: ${dayjs().format("DD MMM YYYY, HH:mm")}`, pageWidth - marginX, 14.5, { align: "right" });
  doc.text(`REF ID: ${refId}`, pageWidth - marginX, 21, { align: "right" });

  let startY = 40;

  // 2. Account Holder & Report Details Box
  const detailsBoxHeight = 22;
  const dividerX = marginX + 108; // x = 122mm
  doc.setDrawColor(...borderColor);
  doc.setLineWidth(0.3);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(marginX, startY, contentWidth, detailsBoxHeight, 2, 2, "FD");

  // Subtle vertical divider inside details box
  doc.setDrawColor(...borderColor);
  doc.line(dividerX, startY + 4, dividerX, startY + detailsBoxHeight - 4);

  // Left column
  const leftLabelX = marginX + 5;
  const leftValueX = marginX + 38;
  const leftValueMaxW = dividerX - leftValueX - 4;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...slate500);
  doc.text("ACCOUNT HOLDER", leftLabelX, startY + 8.5);
  doc.text("REPORT TYPE", leftLabelX, startY + 15.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...slate800);
  const safeHolder = doc.splitTextToSize(String(userName || "Valued User").toUpperCase(), leftValueMaxW)[0] || "";
  doc.text(safeHolder, leftValueX, startY + 8.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...slate600);
  const safeTitle = doc.splitTextToSize(String(reportTitle || "Financial Statement"), leftValueMaxW)[0] || "";
  doc.text(safeTitle, leftValueX, startY + 15.5);

  // Right column (values right-aligned inside the box so they can never overflow)
  const rightLabelX = dividerX + 5;
  const rightValueX = pageWidth - marginX - 5;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...slate500);
  doc.text("RECORDS", rightLabelX, startY + 8.5);
  doc.text("STATUS", rightLabelX, startY + 15.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...slate800);
  doc.text(
    `${transactions.length} ${transactions.length === 1 ? "Transaction" : "Transactions"}`,
    rightValueX,
    startY + 8.5,
    { align: "right" }
  );

  doc.setFontSize(8);
  doc.setTextColor(5, 150, 105); // Emerald 600
  doc.text("VERIFIED STATEMENT", rightValueX, startY + 15.5, { align: "right" });

  startY += detailsBoxHeight + 6;

  // 3. KPI Summary Cards
  let calcIncome = 0;
  let calcExpense = 0;

  transactions.forEach((item) => {
    const amt = Number(item.amount) || 0;
    if ((item.type || "").toLowerCase() === "income") {
      calcIncome += amt;
    } else {
      calcExpense += amt;
    }
  });

  const displayIncome = summaryStats?.totalIncome ?? calcIncome;
  const displayExpense = summaryStats?.totalExpense ?? calcExpense;
  const displayNet = summaryStats?.netBalance ?? (displayIncome - displayExpense);

  const cardGap = 4;
  const cardWidth = (contentWidth - cardGap * 2) / 3; // 58mm exact
  const cardHeight = 19;

  const cards = [
    {
      label: "TOTAL INCOME",
      value: formatCurrency(displayIncome, { showSign: true }),
      bg: [236, 253, 245],
      border: [167, 243, 208],
      text: [4, 120, 87],
    },
    {
      label: "TOTAL EXPENSES",
      value: formatCurrency(displayExpense, { forceMinus: displayExpense > 0 }),
      bg: [254, 242, 242],
      border: [254, 202, 202],
      text: [190, 18, 60],
    },
    {
      label: "NET CASH FLOW",
      value: formatCurrency(displayNet, { showSign: true }),
      bg: [238, 242, 255],
      border: [199, 210, 254],
      text: [67, 56, 202],
    },
  ];

  cards.forEach((card, i) => {
    const x = marginX + i * (cardWidth + cardGap);
    doc.setFillColor(...card.bg);
    doc.setDrawColor(...card.border);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, startY, cardWidth, cardHeight, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...card.text);
    doc.text(card.label, x + 5, startY + 6.5);

    const fontSize = card.value.length > 16 ? 9.5 : 11;
    doc.setFontSize(fontSize);
    doc.text(card.value, x + 5, startY + 14);
  });

  startY += cardHeight + 7;

  // 4. Transactions Table (column widths sum exactly to 182mm)
  const tableHeaders = [
    [
      { content: "#", styles: { halign: "center" } },
      { content: "Date", styles: { halign: "left" } },
      { content: "Title & Notes", styles: { halign: "left" } },
      { content: "Type", styles: { halign: "center" } },
      { content: "Category", styles: { halign: "left" } },
      { content: "Payment Method", styles: { halign: "left" } },
      { content: "Amount (Rs.)", styles: { halign: "right" } },
    ],
  ];

  const tableRows =
    transactions.length > 0
      ? transactions.map((item, index) => {
          const formattedDate = dayjs(item.date).format("YYYY-MM-DD");
          const typeLabel = (item.type || "expense").toUpperCase();
          const notesStr = item.notes ? `\nNote: ${item.notes}` : "";
          const titleAndNotes = `${item.title || "Untitled"}${notesStr}`;
          const amountStr =
            typeLabel === "INCOME"
              ? formatCurrency(item.amount, { showSign: true })
              : formatCurrency(item.amount, { forceMinus: Number(item.amount) > 0 });

          return [
            index + 1,
            formattedDate,
            titleAndNotes,
            typeLabel,
            item.category || "General",
            item.paymentMethod || "Cash",
            amountStr,
          ];
        })
      : [
          [
            {
              content: "No transactions recorded for the selected period.",
              colSpan: 7,
              styles: {
                halign: "center",
                textColor: slate500,
                fontStyle: "italic",
                cellPadding: 10,
                fillColor: slate50,
              },
            },
          ],
        ];

  autoTable(doc, {
    startY,
    margin: { left: marginX, right: marginX, bottom: 20 },
    head: tableHeaders,
    body: tableRows,
    theme: "grid",
    styles: {
      lineColor: borderColor,
      lineWidth: 0.2,
      font: "helvetica",
      overflow: "linebreak",
    },
    headStyles: {
      fillColor: slate800,
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 7.8,
      cellPadding: { top: 3.5, right: 2.5, bottom: 3.5, left: 2.5 },
      valign: "middle",
    },
    bodyStyles: {
      fontSize: 8,
      textColor: slate800,
      cellPadding: { top: 3, right: 2.5, bottom: 3, left: 2.5 },
      valign: "middle",
    },
    alternateRowStyles: {
      fillColor: slate50,
    },
    columnStyles: {
      0: { cellWidth: 8, halign: "center" },
      1: { cellWidth: 22 },
      2: { cellWidth: 44 },
      3: { cellWidth: 18, halign: "center", fontStyle: "bold" },
      4: { cellWidth: 26 },
      5: { cellWidth: 30 },
      6: { cellWidth: 34, halign: "right", fontStyle: "bold" },
    },
    didParseCell: (data) => {
      if (data.section === "body" && transactions.length > 0) {
        if (data.column.index === 3) {
          data.cell.styles.textColor =
            data.cell.text[0] === "INCOME" ? [5, 150, 105] : [225, 29, 72];
        }
        if (data.column.index === 6) {
          const cellText = data.cell.text[0] || "";
          data.cell.styles.textColor = cellText.startsWith("+")
            ? [5, 150, 105]
            : cellText.startsWith("-")
              ? [225, 29, 72]
              : slate800;
        }
      }
    },
    didDrawPage: (data) => {
      doc.setDrawColor(...borderColor);
      doc.setLineWidth(0.3);
      doc.line(marginX, pageHeight - 14, pageWidth - marginX, pageHeight - 14);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(...slate400);
      doc.text(
        "Computer-Generated Financial Statement  |  Expense Tracker",
        marginX,
        pageHeight - 9
      );

      doc.text(
        `Page ${data.pageNumber} of ${totalPagesPlaceholder}`,
        pageWidth - marginX,
        pageHeight - 9,
        { align: "right" }
      );
    },
  });

  if (typeof doc.putTotalPages === "function") {
    doc.putTotalPages(totalPagesPlaceholder);
  }

  const safeName =
    String(userName || "User")
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, "_") || "User";
  const fileName = `Financial_Statement_${safeName}_${dayjs().format("YYYY-MM-DD")}.pdf`;
  doc.save(fileName);
};
