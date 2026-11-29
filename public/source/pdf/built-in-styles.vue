<template>
  <div>
    <div class="control-section">
      <div class="tablediv" style="font-size: 14px;">
        <div class="rowdiv">
          <div class="celldiv">
            <table style="width: 100%;">
              <tbody>
                <tr>
                  <td style="padding-top: 18px; padding-bottom: 18px;">
                    <label for="styleName" style="display: inline-block; margin-right: 18px;">Choose built-in style</label>
                    <input id="styleName" ref="styleElement" type="text" />
                  </td>
                </tr>
                <tr>
                  <td>
                    Click Generate PDF to create a document containing a styled PDF grid. The selected built-in table style, along with the configured header and banded row settings, will be applied to the table.
                  </td>
                </tr>
              </tbody>
            </table>
            <div style="padding-top: 22px;">
              <button id="generateBtn" ref="generateElement" type="button">Generate PDF</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="action-description">
      <p>
        This sample demonstrates how to create and customize a PDF grid using the Syncfusion JavaScript PDF Library.
        Choose a built-in table style to apply predefined formatting to the PDF grid.
      </p>
    </div>

    <div id="description">
      <p>
        This sample demonstrates the table drawing capabilities of the Syncfusion JavaScript PDF Library. It generates a PDF grid from structured JSON data, applies the built-in table style selected from the drop-down list, and renders the grid across multiple PDF pages.
      </p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li><strong>PDF grid creation</strong> - Creates structured tables in PDF documents using the <code>PdfGrid</code> API.</li>
        <li><strong>Built-in table styles</strong> - Applies the selected table style using the <code>PdfGridBuiltinStyle</code> enumeration.</li>
        <li><strong>Grid pagination</strong> - Automatically distributes large datasets across multiple PDF pages while preserving the table layout and structure.</li>
        <li><strong>Grid, row, and cell customization</strong> - Supports extensive formatting options at the grid, row, and cell levels, including fonts, padding, borders, colors, and text styling.</li>
        <li><strong>Nested grid drawing</strong> - Enables rendering a child grid within a parent grid cell to represent hierarchical or related data.</li>
        <li><strong>Horizontal overflow</strong> - Supports managing grids that extend beyond the available page width for improved layout control.</li>
      </ul>

      <p><strong>Documentation Links</strong></p>
      <ul>
        <li><a target="_blank" rel="noopener noreferrer" href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/tables">Working with Tables</a></li>
      </ul>

      <p><strong>More Resources</strong></p>
      <ul>
        <li><a target="_blank" rel="noopener noreferrer" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript PDF Library API Reference</a></li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF Library Overview</a></li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeUnmount, onMounted, ref } from 'vue';
import { Button } from '@syncfusion/ej2-buttons';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { PdfColumnInformation, PdfDocument, PdfFontFamily, PdfGrid, PdfGridBuiltinStyle, PdfLayoutFormat, PdfPage, PdfStandardFont } from '@syncfusion/ej2-pdf';

interface OrderData {
  OrderID: number;
  CustomerID: string;
  ShipName: string;
  ShipAddress: string;
  ShipCity: string;
  ShipPostalCode: string | null;
  ShipCountry: string;
}

export default defineComponent({
  name: 'BuiltInStyles',
  setup() {
    const styleElement = ref<HTMLInputElement | null>(null);
    const generateElement = ref<HTMLButtonElement | null>(null);

    let styleDropDown: DropDownList | null = null;
    let generateButton: Button | null = null;
    let generateHandler: (() => void) | null = null;

    const styleData: { [key: string]: Object }[] = Object.keys(PdfGridBuiltinStyle)
      .filter((key: string): boolean => isNaN(Number(key)))
      .map((key: string): { [key: string]: Object } => {
        const enumValue: PdfGridBuiltinStyle = PdfGridBuiltinStyle[key as keyof typeof PdfGridBuiltinStyle] as PdfGridBuiltinStyle;
        return { text: key.charAt(0).toUpperCase() + key.slice(1), value: enumValue as unknown as Object };
      });

    async function generatePdf(): Promise<void> {
      if (!generateButton || !styleDropDown) {
        return;
      }

      generateButton.disabled = true;

      try {
        const dataSource: OrderData[] = await loadOrderData('https://document.syncfusion.com/content/pdf-resources/Orders.json');

        const columns: PdfColumnInformation[] = [
          { field: 'OrderID', headerText: 'Order ID' },
          { field: 'CustomerID', headerText: 'Customer ID' },
          { field: 'ShipName', headerText: 'Ship Name' },
          { field: 'ShipAddress', headerText: 'Ship Address' },
          { field: 'ShipCity', headerText: 'Ship City' },
          { field: 'ShipPostalCode', headerText: 'Postal Code' },
          { field: 'ShipCountry', headerText: 'Ship Country' }
        ];

        const selectedStyle: PdfGridBuiltinStyle = styleDropDown.value === null || styleDropDown.value === undefined ? PdfGridBuiltinStyle.gridTable4 : Number(styleDropDown.value) as PdfGridBuiltinStyle;

        const grid: PdfGrid = new PdfGrid(dataSource, columns, {
          builtInStyle: selectedStyle,
          style: {
            padding: { left: 2, right: 2 },
            textProperties: { font: new PdfStandardFont(PdfFontFamily.helvetica, 7) }
          }
        });

        const document: PdfDocument = new PdfDocument();
        const page: PdfPage = document.addPage();

        grid.draw(page, { x: 0, y: 0, width: page.graphics.clientSize.width, height: page.graphics.clientSize.height }, new PdfLayoutFormat());

        document.save('GridDrawing.pdf');
        document.destroy();
      } catch (error) {
        console.error('Unable to generate GridDrawing.pdf.', error);
        alert('Unable to load Orders.json or generate the PDF document.');
      } finally {
        if (generateButton) {
          generateButton.disabled = false;
        }
      }
    }

    async function loadOrderData(jsonPath: string): Promise<OrderData[]> {
      const response: Response = await fetch(jsonPath, { cache: 'no-cache' });

      if (!response.ok) {
        throw new Error('Failed to load ' + jsonPath + ': ' + response.status + ' ' + response.statusText);
      }

      const orders: OrderData[] = await response.json() as OrderData[];

      if (!Array.isArray(orders) || orders.length === 0) {
        throw new Error('No order records were found in Orders.json.');
      }

      return orders;
    }

    onMounted(() => {
      if (!styleElement.value || !generateElement.value) {
        return;
      }

      styleDropDown = new DropDownList({
        dataSource: styleData,
        fields: { text: 'text', value: 'value' },
        value: PdfGridBuiltinStyle.gridTable4,
        width: '260px',
        popupHeight: '300px',
        placeholder: 'Choose style'
      });
      styleDropDown.appendTo(styleElement.value);

      generateButton = new Button();
      generateButton.appendTo(generateElement.value);

      generateHandler = (): void => {
        void generatePdf();
      };
      generateButton.element.addEventListener('click', generateHandler);
    });

    onBeforeUnmount(() => {
      if (generateButton && generateHandler) {
        generateButton.element.removeEventListener('click', generateHandler);
      }

      if (styleDropDown) {
        styleDropDown.destroy();
        styleDropDown = null;
      }

      if (generateButton) {
        generateButton.destroy();
        generateButton = null;
      }

      generateHandler = null;
    });

    return { styleElement, generateElement };
  }
});
</script>