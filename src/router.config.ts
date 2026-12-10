import Excelcreate from './excel/create.vue'; 
import Excelattendancetracker from './excel/attendance-tracker.vue'; 
import Excelexpensereport from './excel/expense-report.vue'; 
import Excelyearlysales from './excel/yearly-sales.vue'; 
import Excelformatcells from './excel/format-cells.vue'; 
import Excelcolumnchart from './excel/column-chart.vue'; 
import Exceldatavalidation from './excel/data-validation.vue'; 
import Exceltables from './excel/tables.vue'; 
import Excelformulas from './excel/formulas.vue'; 
import Excelconditionalformatting from './excel/conditional-formatting.vue'; 
import Excelprotection from './excel/protection.vue'; 
import PDFdefault from './pdf/default.vue'; 
import PDFjobapplication from './pdf/job-application.vue'; 
import PDFhelloworld from './pdf/hello-world.vue'; 
import PDFrtltext from './pdf/rtl-text.vue'; 
import PDFbulletsandlists from './pdf/bullets-and-lists.vue'; 
import PDFtextflow from './pdf/text-flow.vue'; 
import PDFshapes from './pdf/shapes.vue'; 
import PDFimageinsertion from './pdf/image-insertion.vue'; 
import PDFextractimage from './pdf/extract-image.vue'; 
import PDFextracttext from './pdf/extract-text.vue'; 
import PDFfindtext from './pdf/find-text.vue'; 
import PDFencryption from './pdf/encryption.vue'; 
import PDFdigitalsignature from './pdf/digital-signature.vue'; 
import PDFdigitalsignaturevalidation from './pdf/digital-signature-validation.vue'; 
import PDFredaction from './pdf/redaction.vue'; 
import PDFdocumentsettings from './pdf/document-settings.vue'; 
import PDFpagesettings from './pdf/page-settings.vue'; 
import PDFheaderandfooter from './pdf/header-and-footer.vue'; 
import PDFlayers from './pdf/layers.vue'; 
import PDFgriddrawing from './pdf/grid-drawing.vue'; 
import PDFannotations from './pdf/annotations.vue'; 
import PDFformfillings from './pdf/form-fillings.vue'; 
import PDFbookmarks from './pdf/bookmarks.vue'; 
import PDFmergedocuments from './pdf/merge-documents.vue'; 
import PDFsplitpdf from './pdf/split-pdf.vue'; 
import PDFwatermarkpdf from './pdf/watermark-pdf.vue'; 
import PDFrearrangepages from './pdf/rearrange-pages.vue'; 
import PowerPointcreatepresentation from './powerpoint/create-presentation.vue'; 
import PowerPointslide from './powerpoint/slide.vue'; 
import PowerPointimage from './powerpoint/image.vue'; 
import PowerPointchart from './powerpoint/chart.vue'; 
import PowerPointtable from './powerpoint/table.vue'; 
import PowerPointheaderandfooter from './powerpoint/header-and-footer.vue'; 
import PowerPointfindandreplace from './powerpoint/find-and-replace.vue'; 
import PowerPointfindandhighlight from './powerpoint/find-and-highlight.vue'; 
import Wordhelloworld from './word/hello-world.vue'; 
import Wordstyles from './word/styles.vue'; 
import Wordtablestyles from './word/table-styles.vue'; 
import Wordimageinsertion from './word/image-insertion.vue'; 
import Wordshapes from './word/shapes.vue'; 
import Wordheaderfooter from './word/header-footer.vue'; 
import Wordbookmarks from './word/bookmarks.vue'; 
import Wordforms from './word/forms.vue'; 
import Wordformattable from './word/format-table.vue'; 
import Wordpiechart from './word/pie-chart.vue'; 
import Wordbarchart from './word/bar-chart.vue'; 
import Wordcreateequation from './word/create-equation.vue'; 
import Wordeditequation from './word/edit-equation.vue'; 
import Wordcreatelatex from './word/create-latex.vue'; 
import Wordeditlatex from './word/edit-latex.vue'; 
import Worddocumentsettings from './word/document-settings.vue'; 
import Wordformfillingandprotection from './word/form-filling-and-protection.vue'; 
import Wordhtmltoword from './word/html-to-word.vue'; 
export default [{path: '/', redirect: '/tailwind3/excel/create.html'},{ path: '/:theme/excel/create.html', component: Excelcreate, meta: {"eCompName":"Excel","eSampleName":"Create","eCategoryName":"GETTING STARTED"} }
,{ path: '/:theme/excel/attendance-tracker.html', component: Excelattendancetracker, meta: {"eCompName":"Excel","eSampleName":"Attendance Tracker","eCategoryName":"Product Showcase"} }
,{ path: '/:theme/excel/expense-report.html', component: Excelexpensereport, meta: {"eCompName":"Excel","eSampleName":"Expense Report","eCategoryName":"Product Showcase"} }
,{ path: '/:theme/excel/yearly-sales.html', component: Excelyearlysales, meta: {"eCompName":"Excel","eSampleName":"Yearly Sales","eCategoryName":"Product Showcase"} }
,{ path: '/:theme/excel/format-cells.html', component: Excelformatcells, meta: {"eCompName":"Excel","eSampleName":"Format Cells","eCategoryName":"FORMATTING"} }
,{ path: '/:theme/excel/column-chart.html', component: Excelcolumnchart, meta: {"eCompName":"Excel","eSampleName":"Column Chart","eCategoryName":"CHART"} }
,{ path: '/:theme/excel/data-validation.html', component: Exceldatavalidation, meta: {"eCompName":"Excel","eSampleName":"Data Validation","eCategoryName":"DATA MANAGEMENT"} }
,{ path: '/:theme/excel/tables.html', component: Exceltables, meta: {"eCompName":"Excel","eSampleName":"Tables","eCategoryName":"Business Intelligence"} }
,{ path: '/:theme/excel/formulas.html', component: Excelformulas, meta: {"eCompName":"Excel","eSampleName":"Formulas","eCategoryName":"FORMULAS"} }
,{ path: '/:theme/excel/conditional-formatting.html', component: Excelconditionalformatting, meta: {"eCompName":"Excel","eSampleName":"Conditional Formatting","eCategoryName":"FORMATTING"} }
,{ path: '/:theme/excel/protection.html', component: Excelprotection, meta: {"eCompName":"Excel","eSampleName":"Protection","eCategoryName":"SECURITY"} }
,{ path: '/:theme/pdf/default.html', component: PDFdefault, meta: {"eCompName":"PDF","eSampleName":"Default","eCategoryName":"PDF"} }
,{ path: '/:theme/pdf/job-application.html', component: PDFjobapplication, meta: {"eCompName":"PDF","eSampleName":"Job Application","eCategoryName":"PRODUCT SHOWCASE"} }
,{ path: '/:theme/pdf/hello-world.html', component: PDFhelloworld, meta: {"eCompName":"PDF","eSampleName":"Hello World","eCategoryName":"GETTING STARTED"} }
,{ path: '/:theme/pdf/rtl-text.html', component: PDFrtltext, meta: {"eCompName":"PDF","eSampleName":"RTL Text","eCategoryName":"DRAWING TEXT"} }
,{ path: '/:theme/pdf/bullets-and-lists.html', component: PDFbulletsandlists, meta: {"eCompName":"PDF","eSampleName":"Bullets And List","eCategoryName":"DRAWING TEXT"} }
,{ path: '/:theme/pdf/text-flow.html', component: PDFtextflow, meta: {"eCompName":"PDF","eSampleName":"Text Flow","eCategoryName":"DRAWING TEXT"} }
,{ path: '/:theme/pdf/shapes.html', component: PDFshapes, meta: {"eCompName":"PDF","eSampleName":"Shapes","eCategoryName":"GRAPHICS"} }
,{ path: '/:theme/pdf/image-insertion.html', component: PDFimageinsertion, meta: {"eCompName":"PDF","eSampleName":"Image Insertion","eCategoryName":"GRAPHICS"} }
,{ path: '/:theme/pdf/extract-image.html', component: PDFextractimage, meta: {"eCompName":"PDF","eSampleName":"Extract Image","eCategoryName":"IMPORT AND EXPORT"} }
,{ path: '/:theme/pdf/extract-text.html', component: PDFextracttext, meta: {"eCompName":"PDF","eSampleName":"Extract Text","eCategoryName":"IMPORT AND EXPORT"} }
,{ path: '/:theme/pdf/find-text.html', component: PDFfindtext, meta: {"eCompName":"PDF","eSampleName":"Find Text","eCategoryName":"IMPORT AND EXPORT"} }
,{ path: '/:theme/pdf/encryption.html', component: PDFencryption, meta: {"eCompName":"PDF","eSampleName":"Encryption","eCategoryName":"SECURITY"} }
,{ path: '/:theme/pdf/digital-signature.html', component: PDFdigitalsignature, meta: {"eCompName":"PDF","eSampleName":"Digital Signature","eCategoryName":"SECURITY"} }
,{ path: '/:theme/pdf/digital-signature-validation.html', component: PDFdigitalsignaturevalidation, meta: {"eCompName":"PDF","eSampleName":"Digital Signature Validation","eCategoryName":"SECURITY"} }
,{ path: '/:theme/pdf/redaction.html', component: PDFredaction, meta: {"eCompName":"PDF","eSampleName":"Redaction","eCategoryName":"SECURITY"} }
,{ path: '/:theme/pdf/document-settings.html', component: PDFdocumentsettings, meta: {"eCompName":"PDF","eSampleName":"Document Settings","eCategoryName":"SETTINGS"} }
,{ path: '/:theme/pdf/page-settings.html', component: PDFpagesettings, meta: {"eCompName":"PDF","eSampleName":"Page Settings","eCategoryName":"SETTINGS"} }
,{ path: '/:theme/pdf/header-and-footer.html', component: PDFheaderandfooter, meta: {"eCompName":"PDF","eSampleName":"Headers and Footers","eCategoryName":"SETTINGS"} }
,{ path: '/:theme/pdf/layers.html', component: PDFlayers, meta: {"eCompName":"PDF","eSampleName":"Layers","eCategoryName":"SETTINGS"} }
,{ path: '/:theme/pdf/grid-drawing.html', component: PDFgriddrawing, meta: {"eCompName":"PDF","eSampleName":"Built-in Styles","eCategoryName":"TABLES"} }
,{ path: '/:theme/pdf/annotations.html', component: PDFannotations, meta: {"eCompName":"PDF","eSampleName":"Annotations","eCategoryName":"USER INTERACTIONS"} }
,{ path: '/:theme/pdf/form-fillings.html', component: PDFformfillings, meta: {"eCompName":"PDF","eSampleName":"Form Fillings","eCategoryName":"USER INTERACTIONS"} }
,{ path: '/:theme/pdf/bookmarks.html', component: PDFbookmarks, meta: {"eCompName":"PDF","eSampleName":"Bookmarks","eCategoryName":"USER INTERACTIONS"} }
,{ path: '/:theme/pdf/merge-documents.html', component: PDFmergedocuments, meta: {"eCompName":"PDF","eSampleName":"Merge Documents","eCategoryName":"MODIFY DOCUMENTS"} }
,{ path: '/:theme/pdf/split-pdf.html', component: PDFsplitpdf, meta: {"eCompName":"PDF","eSampleName":"Split PDF","eCategoryName":"MODIFY DOCUMENTS"} }
,{ path: '/:theme/pdf/watermark-pdf.html', component: PDFwatermarkpdf, meta: {"eCompName":"PDF","eSampleName":"Watermark PDF","eCategoryName":"MODIFY DOCUMENTS"} }
,{ path: '/:theme/pdf/rearrange-pages.html', component: PDFrearrangepages, meta: {"eCompName":"PDF","eSampleName":"Rearrange Pages","eCategoryName":"MODIFY DOCUMENTS"} }
,{ path: '/:theme/powerpoint/create-presentation.html', component: PowerPointcreatepresentation, meta: {"eCompName":"PowerPoint","eSampleName":"Create Presentation","eCategoryName":"Getting Started"} }
,{ path: '/:theme/powerpoint/slide.html', component: PowerPointslide, meta: {"eCompName":"PowerPoint","eSampleName":"Slide","eCategoryName":"Slide Elements"} }
,{ path: '/:theme/powerpoint/image.html', component: PowerPointimage, meta: {"eCompName":"PowerPoint","eSampleName":"Image","eCategoryName":"Slide Elements"} }
,{ path: '/:theme/powerpoint/chart.html', component: PowerPointchart, meta: {"eCompName":"PowerPoint","eSampleName":"Chart","eCategoryName":"Slide Elements"} }
,{ path: '/:theme/powerpoint/table.html', component: PowerPointtable, meta: {"eCompName":"PowerPoint","eSampleName":"Table","eCategoryName":"Slide Elements"} }
,{ path: '/:theme/powerpoint/header-and-footer.html', component: PowerPointheaderandfooter, meta: {"eCompName":"PowerPoint","eSampleName":"Header And Footer","eCategoryName":"Slide Elements"} }
,{ path: '/:theme/powerpoint/find-and-replace.html', component: PowerPointfindandreplace, meta: {"eCompName":"PowerPoint","eSampleName":"Find and Replace","eCategoryName":"Editing"} }
,{ path: '/:theme/powerpoint/find-and-highlight.html', component: PowerPointfindandhighlight, meta: {"eCompName":"PowerPoint","eSampleName":"Find and Highlight","eCategoryName":"Editing"} }
,{ path: '/:theme/word/hello-world.html', component: Wordhelloworld, meta: {"eCompName":"Word","eSampleName":"Hello World","eCategoryName":"GETTING STARTED"} }
,{ path: '/:theme/word/styles.html', component: Wordstyles, meta: {"eCompName":"Word","eSampleName":"Styles","eCategoryName":"FORMATTING"} }
,{ path: '/:theme/word/table-styles.html', component: Wordtablestyles, meta: {"eCompName":"Word","eSampleName":"Table Style","eCategoryName":"FORMATTING"} }
,{ path: '/:theme/word/image-insertion.html', component: Wordimageinsertion, meta: {"eCompName":"Word","eSampleName":"Image Insertion","eCategoryName":"INSERT CONTENT"} }
,{ path: '/:theme/word/shapes.html', component: Wordshapes, meta: {"eCompName":"Word","eSampleName":"Shapes","eCategoryName":"INSERT CONTENT"} }
,{ path: '/:theme/word/header-footer.html', component: Wordheaderfooter, meta: {"eCompName":"Word","eSampleName":"Header and Footer","eCategoryName":"INSERT CONTENT"} }
,{ path: '/:theme/word/bookmarks.html', component: Wordbookmarks, meta: {"eCompName":"Word","eSampleName":"Bookmarks","eCategoryName":"INSERT CONTENT"} }
,{ path: '/:theme/word/forms.html', component: Wordforms, meta: {"eCompName":"Word","eSampleName":"Forms","eCategoryName":"EDITING"} }
,{ path: '/:theme/word/format-table.html', component: Wordformattable, meta: {"eCompName":"Word","eSampleName":"Format Table","eCategoryName":"FORMATTING"} }
,{ path: '/:theme/word/pie-chart.html', component: Wordpiechart, meta: {"eCompName":"Word","eSampleName":"Pie Chart","eCategoryName":"CHARTS"} }
,{ path: '/:theme/word/bar-chart.html', component: Wordbarchart, meta: {"eCompName":"Word","eSampleName":"Bar Chart","eCategoryName":"CHARTS"} }
,{ path: '/:theme/word/create-equation.html', component: Wordcreateequation, meta: {"eCompName":"Word","eSampleName":"Create Equation","eCategoryName":"MATHEMATICAL EQUATION"} }
,{ path: '/:theme/word/edit-equation.html', component: Wordeditequation, meta: {"eCompName":"Word","eSampleName":"Edit Equation","eCategoryName":"MATHEMATICAL EQUATION"} }
,{ path: '/:theme/word/create-latex.html', component: Wordcreatelatex, meta: {"eCompName":"Word","eSampleName":"Create using LaTeX","eCategoryName":"MATHEMATICAL EQUATION"} }
,{ path: '/:theme/word/edit-latex.html', component: Wordeditlatex, meta: {"eCompName":"Word","eSampleName":"Edit using LaTeX","eCategoryName":"MATHEMATICAL EQUATION"} }
,{ path: '/:theme/word/document-settings.html', component: Worddocumentsettings, meta: {"eCompName":"Word","eSampleName":"Document Settings","eCategoryName":"View"} }
,{ path: '/:theme/word/form-filling-and-protection.html', component: Wordformfillingandprotection, meta: {"eCompName":"Word","eSampleName":"Form filling and Protection","eCategoryName":"CONTENT CONTROL"} }
,{ path: '/:theme/word/html-to-word.html', component: Wordhtmltoword, meta: {"eCompName":"Word","eSampleName":"HTML to Word","eCategoryName":"CONVERSIONS"} }
];