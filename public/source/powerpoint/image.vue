<template>
  <div>
    <!-- Main control section for the image sample. -->
    <div class="control-section">
      <div class="tablediv" style="font-size: 14px;">
        <div class="rowdiv">
          <div class="celldiv">
            <table style="width: 100%;">
              <!-- Provides description for image generation. -->
              <tr>
                <td>
                    Click the button to view a PowerPoint presentation generated with images. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document.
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

    <!-- Provides a short description of the sample. -->
    <div id="action-description">
      <p>
        This sample demonstrates how to create a PowerPoint presentation with images from scratch using the 
        <a href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview" 
           style="text-decoration: none;">Javascript PowerPoint Library</a>.
      </p>
    </div>

    <!-- Provides detailed information about the sample features. -->
    <div id="description">
      <p>
        This sample demonstrates how to create a PowerPoint presentation from scratch and add images to the PowerPoint slides.
      </p>

      <!-- Lists the primary features supported by images. -->
      <p><strong>Key Features</strong></p>
      <ul>
        <li>
          <strong>Create presentation from scratch</strong> - Create PowerPoint presentations programmatically using an intuitive object model.
        </li>
        <li>
          <strong>Add images</strong> - Insert images into slides with precise control over bounds and positioning.
        </li>
        <li>
          <strong>Customize slide layouts</strong> - Use different slide layouts including blank layouts for full customization.
        </li>
        <li>
          <strong>Add text overlays</strong> - Combine images with text boxes for enhanced visual presentation.
        </li>
        <li>
          <strong>Text formatting</strong> - Apply formatting such as font size, color, bold, and alignment to text elements.
        </li>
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
  HorizontalAlignmentType
} from '@syncfusion/ej2-pptx';

export default defineComponent({
  name: 'ImageInPowerPoint',

  setup() {
    // Image URL constants
    const IMAGE_URL1 = 'https://document.syncfusion.com/content/powerpoint-resources/intro.png';
    const IMAGE_URL2 = 'https://document.syncfusion.com/content/powerpoint-resources/model.png';

    onMounted(() => {
      const btn = new Button();
      btn.appendTo('#imageBtn');

      (btn.element as HTMLElement).onclick = (): void => {
        void createAndDownloadImagePresentation();
      };
    });

    /**
     * Fetches image data from URL and converts to Uint8Array
     * @param url - The URL of the image to fetch
     * @returns Promise containing the image data as Uint8Array
     */
    async function fetchBytes(url: string): Promise<Uint8Array> {
      const response = await fetch(url, { cache: 'no-cache' });

      if (!response.ok) {
        throw new Error(
          `Failed to load ${url}: ${response.status} ${response.statusText}`
        );
      }

      return new Uint8Array(await response.arrayBuffer());
    }

    /**
     * Creates and downloads a PowerPoint presentation with images
     */
    async function createAndDownloadImagePresentation(): Promise<void> {
      // Fetch images from URLs
      const imageBytes1 = await fetchBytes(IMAGE_URL1);
      const imageBytes2 = await fetchBytes(IMAGE_URL2);

      // Create presentation
      const presentation = Presentation.create();

      // ---------- Slide 1: Full-bleed image + two centered text boxes ----------
      const slide1 = presentation.slides.add({ layout: SlideLayoutType.Blank });

      // Add image to slide 1 (fully fitted to the slide)
      slide1.shapes.addPicture({
        data: imageBytes1,
        name: 'Cover Image',
        bounds: { x: 0, y: 0, width: 960, height: 540 }
      });

      // Add title text box
      const heading = slide1.shapes.addTextBox({
        name: 'Title',
        bounds: { x: 265, y: 191, width: 480, height: 36 }
      });
      heading.addText('Adventure Works', { bold: true, fontSize: 40, color: '#ffffff' });
      
      const paragraphs = heading.textBody?.paragraphs ?? [];
      const paragraph = paragraphs[paragraphs.length - 1];
      if (paragraph !== undefined) {
        paragraph.horizontalAlignment = HorizontalAlignmentType.Center;
      }

      // Add subtitle text box
      const subheading = slide1.shapes.addTextBox({
        name: 'Subtitle',
        bounds: { x: 265, y: 234, width: 480, height: 60 }
      });
      subheading.addText('A brief presentation', { fontSize: 10, color: '#ffffff' });
      
      const paragraphs1 = subheading.textBody?.paragraphs ?? [];
      const paragraph1 = paragraphs1[paragraphs1.length - 1];
      if (paragraph1 !== undefined) {
        paragraph1.horizontalAlignment = HorizontalAlignmentType.Left;
      }

      // ---------- Slide 2: Image above text + heading box in top-left ----------
      const slide2 = presentation.slides.add({ layout: SlideLayoutType.Blank });

      // Add heading text box at the top
      const heading3 = slide2.shapes.addTextBox({
        name: 'Heading',
        bounds: { x: 40, y: 24, width: 300, height: 50 }
      });
      heading3.addText('Our business model', { bold: true, fontSize: 30 });

      // Add image above chart/content (centered on the slide)
      const imgW = 700;
      const imgH = (306 / 1055) * imgW; // ≈ 203
      slide2.shapes.addPicture({
        data: imageBytes2,
        name: 'Center Image',
        bounds: {
          x: 130,
          y: 100,
          width: imgW,
          height: imgH
        }
      });

      // Add descriptive text below the image
      const descriptionBox = slide2.shapes.addTextBox({
        name: 'Description',
        bounds: { x: 100, y: 330, width: 760, height: 150 }
      });
      descriptionBox.addText(
        'Our business model focuses on sustainable practices and customer-centric innovation. We leverage cutting-edge technology to deliver exceptional value.',
        { fontSize: 14, color: '#333333' }
      );

      const descPara = descriptionBox.textBody?.paragraphs ?? [];
      const descParagraph = descPara[descPara.length - 1];
      if (descParagraph !== undefined) {
        descParagraph.horizontalAlignment = HorizontalAlignmentType.Left;
      }

      // Save the presentation
      await presentation.save('Image.pptx');
    }

    return {};
  }
});
</script>
