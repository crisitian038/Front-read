import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { utils as XLSXUtils, write as XLSXWrite } from "xlsx";
import html2canvas from "html2canvas";

/**
 * ===============================
 * EXPORTAR DATOS A EXCEL (.xlsx)
 * ===============================
 */
export const exportToExcel = (
  data,
  fileName = "export",
  sheetName = "Datos"
) => {
  try {
    if (!Array.isArray(data) || data.length === 0) {
      alert("No hay datos para exportar");
      return;
    }

    const ws = XLSXUtils.json_to_sheet(data);
    const wb = XLSXUtils.book_new();
    XLSXUtils.book_append_sheet(wb, ws, sheetName);

    ws["!cols"] = Object.keys(data[0]).map(() => ({ wch: 20 }));

    const wbout = XLSXWrite(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([new Uint8Array(wbout)], {
      type: "application/octet-stream",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${fileName}.xlsx`;
    link.click();

    URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error("❌ Error al exportar a Excel:", error);
    alert("Error al exportar a Excel");
  }
};

/**
 * ===============================
 * EXPORTAR DATOS A PDF (autoTable v5+)
 * ===============================
 */
export const exportToPDF = (
  data,
  fileName = "export",
  title = "Reporte"
) => {
  try {
    if (!Array.isArray(data) || data.length === 0) {
      alert("No hay datos para exportar");
      return;
    }

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    let yPosition = 15;

    // Título
    pdf.setFontSize(16);
    pdf.text(title, pageWidth / 2, yPosition, { align: "center" });
    yPosition += 8;

    // Fecha
    pdf.setFontSize(10);
    pdf.text(
      `Generado: ${new Date().toLocaleDateString("es-MX")}`,
      pageWidth / 2,
      yPosition,
      { align: "center" }
    );
    yPosition += 6;

    const columns = Object.keys(data[0]);

    const rows = data.map((item) =>
      columns.map((col) =>
        item[col] === null || item[col] === undefined
          ? ""
          : String(item[col])
      )
    );

    // ✅ FORMA CORRECTA EN jspdf-autotable v5+
    autoTable(pdf, {
      head: [columns],
      body: rows,
      startY: yPosition,
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [90, 12, 40],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240],
      },
      margin: { left: 10, right: 10 },
    });

    pdf.save(`${fileName}.pdf`);
  } catch (error) {
    console.error("❌ Error al exportar a PDF:", error);
    alert("Error al exportar a PDF");
  }
};

/**
 * ===============================
 * EXPORTAR TABLA HTML A PDF
 * ===============================
 */
export const exportTableToPDF = async (
  tableId,
  fileName = "tabla",
  title = "Reporte"
) => {
  try {
    const element = document.getElementById(tableId);
    if (!element) {
      alert("Tabla no encontrada");
      return;
    }

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();

    pdf.setFontSize(16);
    pdf.text(title, pageWidth / 2, 15, { align: "center" });

    pdf.setFontSize(10);
    pdf.text(
      `Generado: ${new Date().toLocaleDateString("es-MX")}`,
      pageWidth / 2,
      22,
      { align: "center" }
    );

    const imgHeight = (canvas.height * (pageWidth - 20)) / canvas.width;
    pdf.addImage(imgData, "PNG", 10, 30, pageWidth - 20, imgHeight);

    pdf.save(`${fileName}.pdf`);
  } catch (error) {
    console.error("❌ Error al exportar tabla a PDF:", error);
    alert("Error al exportar tabla a PDF");
  }
};

/**
 * ===============================
 * EXPORTAR TABLA HTML A EXCEL
 * ===============================
 */
export const exportTableToExcel = (
  tableId,
  fileName = "tabla"
) => {
  try {
    const element = document.getElementById(tableId);
    if (!element) {
      alert("Tabla no encontrada");
      return;
    }

    const ws = XLSXUtils.table_to_sheet(element);
    const wb = XLSXUtils.book_new();
    XLSXUtils.book_append_sheet(wb, ws, "Datos");

    const wbout = XLSXWrite(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([new Uint8Array(wbout)], {
      type: "application/octet-stream",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${fileName}.xlsx`;
    link.click();

    URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error("❌ Error al exportar tabla a Excel:", error);
    alert("Error al exportar tabla a Excel");
  }
};

/**
 * ===============================
 * FORMATEAR DATOS PARA EXPORTAR
 * ===============================
 */
export const formatDataForExport = (
  data,
  excludeColumns = []
) => {
  if (!Array.isArray(data)) return [];

  return data.map((item) => {
    const formatted = {};
    Object.keys(item).forEach((key) => {
      if (!excludeColumns.includes(key)) {
        formatted[key] = item[key];
      }
    });
    return formatted;
  });
};
