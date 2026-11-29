<template>
  <div>
    <div class="control-section" style="height: calc(100vh - 250px)">
        <div class="tablediv" style="font-size:14px">
            <div class="rowdiv">
                <div class="celldiv">
                    <table width="100%">
                    <tbody>
                        <tr>
                            <td>
                                Generate an Excel workbook that demonstrates rich text, number formats, alignment, merged cells, fonts, borders, fills, and text wrapping.
                            </td>
                        </tr>
                        <tr>
                            <td align="left">
                                <br />
                                <input type="submit" id="formatcellsbtn" class="e-btn" value="Generate Excel"
                                    style="width: 150px; text-transform:capitalize"/>
                                <span id="formatcells-error" role="alert" style="display:none;color:#a4262c;margin-left:12px"></span>
                            </td>
                        </tr>
                    </tbody>
    </table>
                </div>
            </div>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates how to format cells in an Excel workbook using the Vue XLSX library.</p>
    </div>

    <div id="description">
        <p>Create an employee report and apply rich-text formatting, date and currency number formats, text alignment, merged cells, font styles, borders, background colors, text direction, indentation, and wrapped text.</p>
        <p>The employee photo is embedded in the generated workbook.</p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { Button } from "@syncfusion/ej2-buttons";
import { BorderStyle, Workbook, Border, CellStyle } from '@syncfusion/ej2-xlsx';

function solidFill(rgb: string): CellStyle['fill'] {
    return { type: 'pattern', patternType: 'solid', fgColor: { rgb } };
}

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function downloadBytes(bytes: Uint8Array, fileName: string): void {
    const blob = new Blob([bytes.slice().buffer as ArrayBuffer], { type: XLSX_MIME });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}

type BorderEdge = Border['left'];

const EMPLOYEE_IMAGE_URL = 'https://document.syncfusion.com/content/excel-resources/EMPID1.png';

async function generateFormatCells(): Promise<void> {
    const response = await fetch(EMPLOYEE_IMAGE_URL, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error(`Failed to load employee image: ${response.status} ${response.statusText}`);
    }
    const imageBytes = new Uint8Array(await response.arrayBuffer());

    const accent = '395D94';
    const reportFill = 'C6D7EF';
    const noteFill = 'E7EBF7';
    const mediumEdge = (): BorderEdge => ({ style: BorderStyle.Medium, color: { rgb: '000000' } });
    const boxMedium = (): Border => ({ left: mediumEdge(), right: mediumEdge(), top: mediumEdge(), bottom: mediumEdge() });

    const workbook = Workbook.create();
    const sheet = workbook.activeSheet;
    sheet.isGridLinesVisible = false;

    sheet.setColumnWidth(1, 2.29);
    sheet.setColumnWidth(2, 1);
    sheet.setColumnWidth(3, 1);
    sheet.setColumnWidth(4, 15);
    sheet.setColumnWidth(5, 5);
    sheet.setColumnWidth(8, 25);
    sheet.setColumnWidth(10, 2.29);
    sheet.setRowHeight(3, 30);
    sheet.setRowHeight(27, 66);

    for (let row = 9; row <= 29; row++) {
        for (let column = 2; column <= 9; column++) {
            sheet.cell(row, column).style = { fill: solidFill(reportFill) };
        }
    }
    for (let row = 7; row <= 30; row++) {
        sheet.cell(row, 1).style = { fill: solidFill(accent) };
        sheet.cell(row, 10).style = { fill: solidFill(accent) };
    }
    for (let column = 1; column <= 10; column++) {
        sheet.cell(30, column).style = { fill: solidFill(accent) };
    }

    // Title with rich text formatting.
    sheet.range('D3:F3').merge();
    sheet.cell('D3').text = 'Employee Report';
    sheet.cell('D3').style = {
        alignment: { horizontal: 'center', vertical: 'center' },
        font: { name: 'Arial', bold: true, italic: true, size: 16, color: { rgb: '822E1B' }, underline: 'double' }
    };
    const titleFont = workbook.createFont();
    titleFont.name = 'Arial';
    titleFont.size = 16;
    titleFont.bold = true;
    titleFont.italic = true;
    titleFont.color = { rgb: '822E1B' };
    titleFont.underline = 'double';
    sheet.cell('D3').richText.characters(0, 14).font = titleFont;

    // Employee name banner.
    sheet.range('B7:J8').merge();
    sheet.cell('B7').text = 'Antony Jose';
    sheet.cell('B7').style = {
        font: { name: 'Arial', size: 12, bold: true, color: { rgb: 'FFFFFF' } },
        fill: solidFill(accent),
        alignment: { horizontal: 'left', vertical: 'center', indent: 6, readingOrder: 1 }
    };

    // Employee photo.
    sheet.range('C10:D17').merge();
    sheet.addImage(imageBytes, 10, 3, 90, 120);

    const labels = ['Name', 'Title', 'Birth Date', 'Hire date', 'Home phone', 'Extension', 'Home address', 'Salary'];
    const values = ['Antony Jose', 'Sales Manager', '', '', '(206) 555-3412', '', '722 Moss Bay Blvd', ''];
    labels.forEach((label: string, index: number): void => {
        const row = 10 + index * 2;
        sheet.cell(row, 6).text = label;
        sheet.cell(row, 8).text = values[index];
        sheet.cell(row, 6).style = {
            font: { name: 'Arial', size: 10, bold: true, color: { rgb: '404040' } },
            alignment: { horizontal: 'right', vertical: 'center' },
            fill: solidFill(reportFill)
        };
        sheet.cell(row, 8).style = {
            fill: solidFill(reportFill),
            alignment: { horizontal: 'left', vertical: 'center' },
            border: boxMedium()
        };
    });

    sheet.cell('H20').number = 3355;
    sheet.cell('H14').text = '03/08/1963';
    sheet.cell('H16').text = '04/01/1992';
    sheet.cell('H24').text = '$5,000';

    // Wrapped biography text.
    sheet.range('F27:H28').merge();
    sheet.cell('F27').text = 'Antony Jose graduated from St. Andrews University, Scotland, with a BSC degree in 1976. Upon joining the company as a sales representative in 1992, he spent 6 months in an orientation program at the Seattle office and then returned to his permanent post in London. He was promoted to sales manager in March 1993.';
    sheet.cell('F27').style = {
        font: { name: 'Arial', size: 9, color: { rgb: '404040' } },
        fill: solidFill(noteFill),
        alignment: { horizontal: 'left', vertical: 'center', wrapText: true }
    };

    downloadBytes(await workbook.save(), 'FormatCells.xlsx');
}

export default defineComponent({
  name: "FormatCellsXlsIO",
  setup() {
    onMounted(() => {
      const btn = new Button();
      btn.appendTo("#formatcellsbtn");
      (btn.element as HTMLElement).onclick = (): void => {
        const errorMessage = document.getElementById("formatcells-error");
        if (errorMessage) {
          errorMessage.style.display = "none";
          errorMessage.textContent = "";
        }
        generateFormatCells().catch((error: unknown): void => {
          if (errorMessage) {
            errorMessage.textContent = error instanceof Error ? error.message : "Unable to generate the Excel workbook.";
            errorMessage.style.display = "inline";
          }
          console.error("Format Cells Excel sample failed", error);
        });
      };
    });

    return {};
  },
});
</script>
