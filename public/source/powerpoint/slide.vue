<template>
  <div>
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
                  <input id="imageBtn" class="e-btn" value="Create Presentation"
                    style="width: 150px; text-transform:capitalize" type="button" />
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div id="action-description">
      This sample demonstrates how to add slides to a PowerPoint presentation using the 
        <a href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview" 
           style="text-decoration: none;">Javascript PowerPoint Library</a>.
    </div>

    <div id="description">
      <p>This sample demonstrates how to create a PowerPoint presentation with multiple slides containing text, images, and tables.</p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li><strong>Add slides</strong> - Add slides to a presentation using built-in slide layouts.</li>
        <li><strong>Add text boxes</strong> - Add and customize text boxes in the slides.</li>
        <li><strong>Add images</strong> - Add images into slides with precise control over positions on slides.</li>
        <li><strong>Add tables</strong> - Add tables with customized rows, columns, and cell content.</li>
      </ul>
      <p><strong>Documentation Links</strong></p>
      <ul>
        <li><a target="_blank"
                href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/working-with-slide">Working
                with Slide</a></li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { Button } from '@syncfusion/ej2-buttons';
import {
  Presentation,
  SlideLayoutType,
  HorizontalAlignmentType,
  TextSpacingType
} from '@syncfusion/ej2-pptx';

export default defineComponent({
  name: 'SlidePptx',

  setup() {
    onMounted(() => {
      const btn = new Button();
      btn.appendTo('#imageBtn');

      (btn.element as HTMLElement).onclick = (): void => {
        void generatePresentation();
      };
    });

    async function fetchBytes(url: string): Promise<Uint8Array> {
      const response = await fetch(url, { cache: 'no-cache' });

      if (!response.ok) {
        throw new Error(
          `Failed to load ${url}: ${response.status} ${response.statusText}`
        );
      }

      return new Uint8Array(await response.arrayBuffer());
    }

    async function generatePresentation(): Promise<void> {
      const imageBytes =
        'https://document.syncfusion.com/content/powerpoint-resources/adventure.png';

      const PT = 72; // 1 inch = 72 pt

      const presentation = Presentation.create();

      // ============ Slide 1 — Title ("Essential Presentation") ============
      const slide1 = presentation.slides.add({
        layout: SlideLayoutType.Blank
      });

      const SLIDE_W = 960;
      const SLIDE_H = 540;

      const titleW = 10.32 * PT;
      const titleH = 2 * PT;

      const title = slide1.shapes.addTextBox({
        bounds: {
          x: (SLIDE_W - titleW) / 2,
          y: (SLIDE_H - titleH) / 2,
          width: titleW,
          height: titleH
        },
        name: 'Title 1'
      });

      const p1 = title.textBody!.addParagraph();
      p1.horizontalAlignment = HorizontalAlignmentType.Center;
      const r1 = p1.addTextPart('ESSENTIAL PRESENTATION');
      r1.font.fontName = 'HelveticaNeue LT 65 Medium';
      r1.font.fontSize = 48;
      r1.font.bold = true;

      // ============ Slide 2 — "Slide with simple text" ============
      const slide2 = presentation.slides.add({
        layout: SlideLayoutType.Blank
      });

      const heading = slide2.shapes.addTextBox({
        bounds: {
          x: 0.77 * PT,
          y: 0.32 * PT,
          width: 7.96 * PT,
          height: 0.99 * PT
        },
        name: 'Heading'
      });
      const p2 = heading.textBody!.addParagraph();
      const run2 = p2.addTextPart('Slide with simple text');
      run2.font.fontName = 'Helvetica CE 35 Thin';
      run2.font.fontSize = 40;

      const LOREM = [
        'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',
        'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
        'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',
        'Vestibulum duis integer diam mi libero felis, sollicitudin id dictum etiam blandit lacus, ac condimentum magna dictumst interdum et,',
        'nam commodo mi habitasse enim fringilla nunc, amet aliquam sapien per tortor luctus. Conubia voluptates at nunc, congue lectus, malesuada nulla.',
        '',
        'Rutrum quo morbi, feugiat sed mi turpis, ac cursus integer ornare dolor. Purus dui in et tincidunt, sed eros pede adipiscing tellus, est suscipit nulla,',
        'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',
        'arcu nec fringilla vel aliquam, mollis lorem rerum hac vestibulum ante nullam. Volutpat a lectus, lorem pulvinar quis. Lobortis vehicula in imperdiet orci urna.'
      ];

      const body2 = slide2.shapes.addTextBox({
        bounds: {
          x: 1.21 * PT,
          y: 1.66 * PT,
          width: 10.08 * PT,
          height: 5.13 * PT
        },
        name: 'Content'
      });
      for (const text of LOREM) {
        const para = body2.textBody!.addParagraph();
        para.lineSpacing = { type: TextSpacingType.Points, value: 21 };
        para.horizontalAlignment = HorizontalAlignmentType.Left;
        const run = para.addTextPart(text);
        run.font.fontName = 'Calibri (Body)';
        run.font.fontSize = 15;
      }

      // ============ Slide 3 — "Slide with Image" (picture + caption) ============
      const slide3 = presentation.slides.add({
        layout: SlideLayoutType.Blank
      });

      const t3 = slide3.shapes.addTextBox({
        bounds: {
          x: 0.77 * PT,
          y: 0.32 * PT,
          width: 7.96 * PT,
          height: 0.99 * PT
        },
        name: 'Title'
      });
      const run3 = t3.textBody!.addParagraph().addTextPart('Slide with Image');
      run3.font.fontName = 'Helvetica CE 35 Thin';
      run3.font.fontSize = 40;

      const CAPTION = [
        'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',
        'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
        'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.'
      ];
      const cap3 = slide3.shapes.addTextBox({
        bounds: {
          x: 8.03 * PT,
          y: 1.96 * PT,
          width: 4.39 * PT,
          height: 4.53 * PT
        },
        name: 'Caption'
      });
      for (const text of CAPTION) {
        const para = cap3.textBody!.addParagraph();
        para.horizontalAlignment = HorizontalAlignmentType.Left;
        const run = para.addTextPart(text);
        run.font.fontName = 'Helvetica CE 35 Thin';
        run.font.fontSize = 16;
      }

      const adventure = await fetchBytes(imageBytes);
      slide3.shapes.addPicture({
        data: adventure,
        name: 'TabletPicture',
        bounds: {
          x: 0.81 * PT,
          y: 1.96 * PT,
          width: 6.63 * PT,
          height: 4.43 * PT
        }
      });

      // ============ Slide 4 — "Slide with Table" ============
      const slide4 = presentation.slides.add({
        layout: SlideLayoutType.Blank
      });

      const t4 = slide4.shapes.addTextBox({
        bounds: {
          x: 0.77 * PT,
          y: 0.32 * PT,
          width: 7.96 * PT,
          height: 0.99 * PT
        },
        name: 'Title'
      });

      const run4 = t4.textBody!.addParagraph().addTextPart('Slide with Table');
      run4.font.fontName = 'Helvetica CE 35 Thin';
      run4.font.fontSize = 40;

      const table = slide4.shapes.addTable({
        rows: 6,
        columns: 6,
        bounds: {
          x: 0.81 * PT,
          y: 1.54 * PT,
          width: 11.43 * PT,
          height: 3.8 * PT
        },
        title: 'Table 1',
        rowHeights: [0.85, 0.42, 0.85, 0.85, 0.85, 0.85].map((h) => h * PT)
      });

      const TABLE_DATA = [
        ['1', 'New Orleans Cajun Delights', 'Shelley Burke', 'P.O. Box 78934', 'New Orleans', 'USA'],
        ['2', "Cooperativa de Quesos 'Las Cabras", 'Antonio del Valle Saavedra', 'Calle del Rosal 4', 'Oviedo', 'Spain'],
        ['3', 'Mayumi', 'Mayumi Ohno', '92 Setsuko Chuo-ku', 'Osaka', 'Japan'],
        ['4', 'Pavlova, Ltd.', 'Ian Devling', '74 Rose St. Moonie Ponds', 'Melbourne', 'Australia'],
        ['5', 'Specialty Biscuits, Ltd.', 'Peter Wilson', "29 King's Way", 'Manchester', 'UK']
      ];

      const header = ['ID', 'Company Name', 'Contact Name', 'Address', 'City', 'Country'];

      const put = (row: number, col: number, text: string, bold = false): void => {
        const cell = table.getCell(row, col);
        cell.setDirectCellProperties({ anchor: 'ctr' });
        const para = cell.textBody!.paragraphs[0] ?? cell.textBody!.addParagraph();
        para.horizontalAlignment = HorizontalAlignmentType.Center;
        para.addTextPart(text).font.bold = bold;
      };

      for (let c = 0; c < 6; c++) put(0, c, header[c], true);
      for (let r = 0; r < 5; r++)
        for (let c = 0; c < 6; c++) put(r + 1, c, TABLE_DATA[r][c]);

      // Saves the presentation and downloads it as Slide.pptx in the browser.
      await presentation.save('Slide.pptx');
    }

    return {};
  }
});
</script>
