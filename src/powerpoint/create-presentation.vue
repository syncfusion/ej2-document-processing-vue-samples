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
      This sample demonstrates how to create a PowerPoint presentation from scratch using the 
        <a href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview" 
           style="text-decoration: none;">Javascript PowerPoint Library</a>.
    </div>

    <div id="description">
      <p>This sample demonstrates how to create a PowerPoint presentation from scratch and add text boxes and images to the PowerPoint slides.</p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li><strong>Create presentation from scratch</strong> - Create PowerPoint presentations programmatically using an intuitive object model.</li>
        <li><strong>Add text boxes</strong> - Add and customize text boxes into the slides.</li>
        <li><strong>Add images</strong> - Add images into slides with precise control over positions on slides.</li>
        <li><strong>Customize text formatting</strong> - Comprehensive support for text font formatting.</li>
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
  name: 'GettingStartedPptx',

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

      const cycleLogo = await fetchBytes(
        'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg'
      );

      const adventure = await fetchBytes(
        'https://document.syncfusion.com/content/powerpoint-resources/adventure.png'
      );

      const presentation = Presentation.create();

      // Slide 1
      const slide1 = presentation.slides.add({
        layout: SlideLayoutType.Blank
      });

      const titleBox1 = slide1.shapes.addTextBox({
        bounds: {
          x: 55,
          y: 23,
          width: 853,
          height: 72
        }
      });

      const titlePara1 = titleBox1.textBody!.addParagraph();
      titlePara1.horizontalAlignment =
        HorizontalAlignmentType.Center;

      const titleText1 =
        titlePara1.addTextPart('Adventure Works Cycles');

      titleText1.font.fontSize = 36;

      const contentBox = slide1.shapes.addTextBox({
        bounds: {
          x: 66,
          y: 132,
          width: 543,
          height: 350
        }
      });

      const para1 = contentBox.textBody!.addParagraph();
      para1.firstLineIndent = -22;
      para1.lineSpacing = {
        type: TextSpacingType.Points,
        value: 38
      };
      para1.spaceBefore = {
        type: TextSpacingType.Points,
        value: 10
      };

      para1.addTextPart(
        'Adventure Works Cycles, the fictitious company on which the Adventure Works sample databases are based, is a large, multinational manufacturing company.'
      );

      const para2 = contentBox.textBody!.addParagraph();
      para2.firstLineIndent = -22;
      para2.lineSpacing = {
        type: TextSpacingType.Points,
        value: 38
      };
      para2.spaceBefore = {
        type: TextSpacingType.Points,
        value: 10
      };

      para2.addTextPart(
        'The company manufactures and sells metal and composite bicycles to North American, European, and Asian commercial markets. While its base operation is located in Bothell, Washington, with 290 employees, several regional sales teams are located throughout their market base.'
      );

      slide1.shapes.addPicture({
        data: cycleLogo,
        bounds: {
          x: 620,
          y: 246,
          width: 328,
          height: 123
        }
      });

      // Slide 2
      const slide2 = presentation.slides.add({
        layout: SlideLayoutType.Blank
      });

      const titleBox2 = slide2.shapes.addTextBox({
        bounds: {
          x: 62,
          y: 22,
          width: 830,
          height: 66
        }
      });

      const titlePara2 = titleBox2.textBody!.addParagraph();
      titlePara2.horizontalAlignment =
        HorizontalAlignmentType.Center;

      const titleText2 =
        titlePara2.addTextPart('About Adventure Works Cycles');

      titleText2.font.fontSize = 40;

      slide2.shapes.addPicture({
        data: adventure,
        bounds: {
          x: 172,
          y: 155,
          width: 643,
          height: 256
        }
      });

      // Saves the presentation and downloads it as CreatePresentation.pptx in the browser.
      await presentation.save('CreatePresentation.pptx');
    }

    return {};
  }
});
</script>