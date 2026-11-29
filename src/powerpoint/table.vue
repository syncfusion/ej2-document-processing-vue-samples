<template>
  <div>
    <!-- Main control section for the table sample. -->
    <div class="control-section">
      <div class="tablediv" style="font-size:14px">
        <div class="rowdiv">
          <div class="celldiv">
            <table width="100%">
              <tr>
                <td>
                  Click the button to view a PowerPoint presentation generated. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document.
                </td>
              </tr>
              <tr>
                <td align="left">
                  <br />
                  <input id="tableBtn" class="e-btn" value="Create Presentation"
                    style="width: 150px; text-transform:capitalize" type="button" />
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Provides a short description of the sample. -->
    <div id="action-description">
      <p>
        This sample demonstrates how to create and customize a table in a PowerPoint presentation
        using the 
        <a href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview" 
           style="text-decoration: none;">Javascript PowerPoint Library</a>.
      </p>
    </div>

    <!-- Provides detailed information about the sample features. -->
    <div id="description">
      <p>
        This sample demonstrates the table creation and formatting features of the Syncfusion Vue PowerPoint
        Library.
      </p>

      <!-- Lists the primary features supported by the table. -->
      <p><strong>Key Features</strong></p>
      <ul>
        <li>
          <strong>Table creation</strong> - Creates structured tables in PowerPoint presentations.
        </li>
        <li>
          <strong>Table formatting</strong> - Applies formatting such as cell background colors,
          font styles, and text alignment.
        </li>
        <li>
          <strong>Header styling</strong> - Formats the header row with bold text, white font color,
          and blue background.
        </li>
        <li>
          <strong>Alternating row colors</strong> - Applies alternating background colors to data
          rows for better readability.
        </li>
      </ul>

      <p><strong>Documentation Links</strong></p>
      <ul>
        <li><a target="_blank"
                href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/working-with-tables">Working with Tables</a></li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { Button } from '@syncfusion/ej2-buttons';
import {
  Presentation,
  HorizontalAlignmentType,
  SlideLayoutType
} from '@syncfusion/ej2-pptx';

export default defineComponent({
  name: 'TableInPowerPoint',

  setup() {
    onMounted(() => {
      const btn = new Button();
      btn.appendTo('#tableBtn');

      (btn.element as HTMLElement).onclick = (): void => {
        void createAndDownloadTablePresentation();
      };
    });

    async function createAndDownloadTablePresentation() {
      // Create a presentation instance.
      const presentation = Presentation.create();

      // Add a blank slide.
      const slide = presentation.slides.add({
        layout: SlideLayoutType.Blank
      });

      // --- Title Text Box ---
      const titleTextBox = slide.shapes.addTextBox({
        bounds: {
          x: 1.17 * 72,
          y: 0,
          width: 11 * 72,
          height: 1.76 * 72,
        },
        name: 'Title',
      });

      const titleTextBody = titleTextBox.textBody;
      const titleParagraph = titleTextBody?.addParagraph();

      if (titleParagraph) {
        titleParagraph.horizontalAlignment = HorizontalAlignmentType.Center;

        const titleTextPart = titleParagraph.addTextPart('TARGET VS PERFORMANCE');
        titleTextPart.font.fontName = 'Arial';
        titleTextPart.font.fontSize = 28;
        titleTextPart.font.bold = true;
      }

      // --- Table ---
      const table = slide.shapes.addTable({
        rows: 10,
        columns: 9,
        title: 'PerformanceTable',
        bounds: {
          x: 0.86 * 72,
          y: 1.33 * 72,
          width: 11.9 * 72,
          height: 5.26 * 72,
        },
      });

      // --- Header Row ---
      const headerValues: string[] = [
        'Month',
        'Product A',
        'Product B',
        'Product C',
        'Product D',
        'Product E',
        'Product F',
        'Average',
        'Target',
      ];

      for (let columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
        const headerCell = table.getCell(0, columnIndex);

        headerCell.setDirectCellProperties({
          anchor: 'ctr',
        });

        const headerTextBody = headerCell.textBody;
        if (!headerTextBody) {
          continue;
        }

        const headerParagraph = headerTextBody.paragraphs[0] ?? headerTextBody.addParagraph();

        headerParagraph.horizontalAlignment = HorizontalAlignmentType.Center;

        const headerTextPart = headerParagraph.addTextPart(
          headerValues[columnIndex]
        );

        headerTextPart.font.fontName = 'Arial';
        headerTextPart.font.fontSize = 14;
        headerTextPart.font.bold = true;
      }

      // --- Table Data ---
      const salesData: string[][] = [
        ['Jan', '20000', '4200', '8000', '12000', '4700', '15000', '9000', '10000'],
        ['Feb', '30000', '12000', '4200', '14000', '12000', '16000', '12000', '15000'],
        ['Mar', '43000', '30000', '15000', '20000', '15000', '11000', '22000', '20000'],
        ['Apr', '35000', '27000', '21000', '25000', '21000', '14000', '23800', '25000'],
        ['May', '40000', '33000', '26000', '30000', '25000', '17000', '28500', '30000'],
        ['Jun', '50000', '41000', '33000', '36000', '33000', '20000', '35500', '35000'],
        ['Jul', '55000', '45000', '39000', '40000', '37000', '22000', '39700', '40000'],
        ['Aug', '60000', '48000', '42000', '45000', '40000', '25000', '43300', '45000'],
        ['Sep', '63000', '52000', '48000', '48000', '44000', '27000', '46700', '50000'],
      ];

      // Populate table rows.
      for (let rowIndex = 0; rowIndex < salesData.length; rowIndex++) {
        for (let columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
          const dataCell = table.getCell(rowIndex + 1, columnIndex);

          const cellTextBody = dataCell.textBody;
          if (!cellTextBody) {
            continue;
          }

          const cellParagraph = cellTextBody.paragraphs[0] ?? cellTextBody.addParagraph();

          cellParagraph.horizontalAlignment = HorizontalAlignmentType.Left;

          const cellTextPart = cellParagraph.addTextPart(
            salesData[rowIndex][columnIndex]
          );

          cellTextPart.font.fontName = 'Arial';
          cellTextPart.font.fontSize = 14;
        }
      }

      // Save & Download
      await presentation.save('TablePresentation.pptx');
    }

    return {};
  }
});
</script>
