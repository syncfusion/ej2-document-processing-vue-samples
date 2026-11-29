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
                  <input id="createBtn" class="e-btn" value="Create Presentation"
                    style="width: 150px; text-transform:capitalize" type="button" />
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div id="action-description">
      This sample demonstrates how to add headers and footers to slides in a PowerPoint presentation using the 
        <a href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview" 
           style="text-decoration: none;">Javascript PowerPoint Library</a>.
    </div>

    <div id="description">
      <p>This sample demonstrates how to add headers and footers, including date-time, footer text, and slide number, to PowerPoint slides and notes slides.</p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li><strong>Add slide headers and footers</strong> - Show footer text, slide numbers, and date-time on every slide.</li>
        <li><strong>Add notes slide headers</strong> - Add a header to the notes slide for printed handouts.</li>
        <li><strong>Customize footer text</strong> - Set custom footer text on all slides.</li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { Button } from '@syncfusion/ej2-buttons';
import { Presentation } from '@syncfusion/ej2-pptx';

export default defineComponent({
  name: 'HeaderAndFooter',

  setup() {
    const inputTemplateUrl =
      'https://document.syncfusion.com/content/powerpoint-resources/HeaderFooterTemplate.pptx';

    onMounted(() => {
      const btn = new Button();
      btn.appendTo('#createBtn');

      (btn.element as HTMLElement).onclick = (): void => {
        void addHeadersAndFooters();
      };
    });

    async function addHeadersAndFooters(): Promise<void> {
      // Open an existing presentation.
      const response = await fetch(inputTemplateUrl);
      const pptxBytes = new Uint8Array(await response.arrayBuffer());

      const presentation = await Presentation.open(pptxBytes);

      // Add date-time, footer, and slide number to all slides.
      for (const slide of presentation.slides) {
        slide.headersFooters.dateAndTime.visible = true;

        slide.headersFooters.footer.visible = true;
        slide.headersFooters.footer.text = 'Footer';

        slide.headersFooters.slideNumber.visible = true;
      }

      // Add a notes slide to the first slide.
      const notesSlide = presentation.slides[0].addNotesSlide();

      // Add a header to the notes slide.
      notesSlide.headersFooters.header.visible = true;
      notesSlide.headersFooters.header.text = 'Header';

      // Save the presentation.
      await presentation.save('HeaderFooter.pptx');
    }

    return {};
  }
});
</script>
