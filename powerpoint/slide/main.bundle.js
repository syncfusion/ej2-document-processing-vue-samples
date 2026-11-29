/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./Samples/powerpoint/slide/main.js"
/*!******************************************!*\
  !*** ./Samples/powerpoint/slide/main.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/powerpoint/slide/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/slide/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/slide/App.vue?vue&type=script&lang=ts"
/*!*****************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/slide/App.vue?vue&type=script&lang=ts ***!
  \*****************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-pptx */ \"./node_modules/@syncfusion/ej2-pptx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: 'SlidePptx',\n    setup: function () {\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            btn.appendTo('#imageBtn');\n            btn.element.onclick = function () {\n                void generatePresentation();\n            };\n        });\n        function fetchBytes(url) {\n            return __awaiter(this, void 0, void 0, function () {\n                var response, _a;\n                return __generator(this, function (_b) {\n                    switch (_b.label) {\n                        case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];\n                        case 1:\n                            response = _b.sent();\n                            if (!response.ok) {\n                                throw new Error(\"Failed to load \".concat(url, \": \").concat(response.status, \" \").concat(response.statusText));\n                            }\n                            _a = Uint8Array.bind;\n                            return [4 /*yield*/, response.arrayBuffer()];\n                        case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];\n                    }\n                });\n            });\n        }\n        function generatePresentation() {\n            return __awaiter(this, void 0, void 0, function () {\n                var imageBytes, PT, presentation, slide1, SLIDE_W, SLIDE_H, titleW, titleH, title, p1, r1, slide2, heading, p2, run2, LOREM, body2, _i, LOREM_1, text, para, run, slide3, t3, run3, CAPTION, cap3, _a, CAPTION_1, text, para, run, adventure, slide4, t4, run4, table, TABLE_DATA, header, put, c, r, c;\n                return __generator(this, function (_b) {\n                    switch (_b.label) {\n                        case 0:\n                            imageBytes = 'https://document.syncfusion.com/content/powerpoint-resources/adventure.png';\n                            PT = 72;\n                            presentation = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.Presentation.create();\n                            slide1 = presentation.slides.add({\n                                layout: _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.SlideLayoutType.Blank\n                            });\n                            SLIDE_W = 960;\n                            SLIDE_H = 540;\n                            titleW = 10.32 * PT;\n                            titleH = 2 * PT;\n                            title = slide1.shapes.addTextBox({\n                                bounds: {\n                                    x: (SLIDE_W - titleW) / 2,\n                                    y: (SLIDE_H - titleH) / 2,\n                                    width: titleW,\n                                    height: titleH\n                                },\n                                name: 'Title 1'\n                            });\n                            p1 = title.textBody.addParagraph();\n                            p1.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Center;\n                            r1 = p1.addTextPart('ESSENTIAL PRESENTATION');\n                            r1.font.fontName = 'HelveticaNeue LT 65 Medium';\n                            r1.font.fontSize = 48;\n                            r1.font.bold = true;\n                            slide2 = presentation.slides.add({\n                                layout: _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.SlideLayoutType.Blank\n                            });\n                            heading = slide2.shapes.addTextBox({\n                                bounds: {\n                                    x: 0.77 * PT,\n                                    y: 0.32 * PT,\n                                    width: 7.96 * PT,\n                                    height: 0.99 * PT\n                                },\n                                name: 'Heading'\n                            });\n                            p2 = heading.textBody.addParagraph();\n                            run2 = p2.addTextPart('Slide with simple text');\n                            run2.font.fontName = 'Helvetica CE 35 Thin';\n                            run2.font.fontSize = 40;\n                            LOREM = [\n                                'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',\n                                'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',\n                                'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',\n                                'Vestibulum duis integer diam mi libero felis, sollicitudin id dictum etiam blandit lacus, ac condimentum magna dictumst interdum et,',\n                                'nam commodo mi habitasse enim fringilla nunc, amet aliquam sapien per tortor luctus. Conubia voluptates at nunc, congue lectus, malesuada nulla.',\n                                '',\n                                'Rutrum quo morbi, feugiat sed mi turpis, ac cursus integer ornare dolor. Purus dui in et tincidunt, sed eros pede adipiscing tellus, est suscipit nulla,',\n                                'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',\n                                'arcu nec fringilla vel aliquam, mollis lorem rerum hac vestibulum ante nullam. Volutpat a lectus, lorem pulvinar quis. Lobortis vehicula in imperdiet orci urna.'\n                            ];\n                            body2 = slide2.shapes.addTextBox({\n                                bounds: {\n                                    x: 1.21 * PT,\n                                    y: 1.66 * PT,\n                                    width: 10.08 * PT,\n                                    height: 5.13 * PT\n                                },\n                                name: 'Content'\n                            });\n                            for (_i = 0, LOREM_1 = LOREM; _i < LOREM_1.length; _i++) {\n                                text = LOREM_1[_i];\n                                para = body2.textBody.addParagraph();\n                                para.lineSpacing = { type: _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.TextSpacingType.Points, value: 21 };\n                                para.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Left;\n                                run = para.addTextPart(text);\n                                run.font.fontName = 'Calibri (Body)';\n                                run.font.fontSize = 15;\n                            }\n                            slide3 = presentation.slides.add({\n                                layout: _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.SlideLayoutType.Blank\n                            });\n                            t3 = slide3.shapes.addTextBox({\n                                bounds: {\n                                    x: 0.77 * PT,\n                                    y: 0.32 * PT,\n                                    width: 7.96 * PT,\n                                    height: 0.99 * PT\n                                },\n                                name: 'Title'\n                            });\n                            run3 = t3.textBody.addParagraph().addTextPart('Slide with Image');\n                            run3.font.fontName = 'Helvetica CE 35 Thin';\n                            run3.font.fontSize = 40;\n                            CAPTION = [\n                                'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',\n                                'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',\n                                'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.'\n                            ];\n                            cap3 = slide3.shapes.addTextBox({\n                                bounds: {\n                                    x: 8.03 * PT,\n                                    y: 1.96 * PT,\n                                    width: 4.39 * PT,\n                                    height: 4.53 * PT\n                                },\n                                name: 'Caption'\n                            });\n                            for (_a = 0, CAPTION_1 = CAPTION; _a < CAPTION_1.length; _a++) {\n                                text = CAPTION_1[_a];\n                                para = cap3.textBody.addParagraph();\n                                para.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Left;\n                                run = para.addTextPart(text);\n                                run.font.fontName = 'Helvetica CE 35 Thin';\n                                run.font.fontSize = 16;\n                            }\n                            return [4 /*yield*/, fetchBytes(imageBytes)];\n                        case 1:\n                            adventure = _b.sent();\n                            slide3.shapes.addPicture({\n                                data: adventure,\n                                name: 'TabletPicture',\n                                bounds: {\n                                    x: 0.81 * PT,\n                                    y: 1.96 * PT,\n                                    width: 6.63 * PT,\n                                    height: 4.43 * PT\n                                }\n                            });\n                            slide4 = presentation.slides.add({\n                                layout: _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.SlideLayoutType.Blank\n                            });\n                            t4 = slide4.shapes.addTextBox({\n                                bounds: {\n                                    x: 0.77 * PT,\n                                    y: 0.32 * PT,\n                                    width: 7.96 * PT,\n                                    height: 0.99 * PT\n                                },\n                                name: 'Title'\n                            });\n                            run4 = t4.textBody.addParagraph().addTextPart('Slide with Table');\n                            run4.font.fontName = 'Helvetica CE 35 Thin';\n                            run4.font.fontSize = 40;\n                            table = slide4.shapes.addTable({\n                                rows: 6,\n                                columns: 6,\n                                bounds: {\n                                    x: 0.81 * PT,\n                                    y: 1.54 * PT,\n                                    width: 11.43 * PT,\n                                    height: 3.8 * PT\n                                },\n                                title: 'Table 1',\n                                rowHeights: [0.85, 0.42, 0.85, 0.85, 0.85, 0.85].map(function (h) { return h * PT; })\n                            });\n                            TABLE_DATA = [\n                                ['1', 'New Orleans Cajun Delights', 'Shelley Burke', 'P.O. Box 78934', 'New Orleans', 'USA'],\n                                ['2', \"Cooperativa de Quesos 'Las Cabras\", 'Antonio del Valle Saavedra', 'Calle del Rosal 4', 'Oviedo', 'Spain'],\n                                ['3', 'Mayumi', 'Mayumi Ohno', '92 Setsuko Chuo-ku', 'Osaka', 'Japan'],\n                                ['4', 'Pavlova, Ltd.', 'Ian Devling', '74 Rose St. Moonie Ponds', 'Melbourne', 'Australia'],\n                                ['5', 'Specialty Biscuits, Ltd.', 'Peter Wilson', \"29 King's Way\", 'Manchester', 'UK']\n                            ];\n                            header = ['ID', 'Company Name', 'Contact Name', 'Address', 'City', 'Country'];\n                            put = function (row, col, text, bold) {\n                                var _a;\n                                if (bold === void 0) { bold = false; }\n                                var cell = table.getCell(row, col);\n                                cell.setDirectCellProperties({ anchor: 'ctr' });\n                                var para = (_a = cell.textBody.paragraphs[0]) !== null && _a !== void 0 ? _a : cell.textBody.addParagraph();\n                                para.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Center;\n                                para.addTextPart(text).font.bold = bold;\n                            };\n                            for (c = 0; c < 6; c++)\n                                put(0, c, header[c], true);\n                            for (r = 0; r < 5; r++)\n                                for (c = 0; c < 6; c++)\n                                    put(r + 1, c, TABLE_DATA[r][c]);\n                            // Saves the presentation and downloads it as Slide.pptx in the browser.\n                            return [4 /*yield*/, presentation.save('Slide.pptx')];\n                        case 2:\n                            // Saves the presentation and downloads it as Slide.pptx in the browser.\n                            _b.sent();\n                            return [2 /*return*/];\n                    }\n                });\n            });\n        }\n        return {};\n    }\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/slide/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/slide/App.vue?vue&type=template&id=d6ef1c9a&ts=true"
/*!*****************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/slide/App.vue?vue&type=template&id=d6ef1c9a&ts=true ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tr><td> Click the button to view a PowerPoint presentation generated. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document. </td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"imageBtn\\\" class=\\\"e-btn\\\" value=\\\"Create Presentation\\\" style=\\\"width:150px;text-transform:capitalize;\\\" type=\\\"button\\\"></td></tr></table></div></div></div></div><div id=\\\"action-description\\\"> This sample demonstrates how to add slides to a PowerPoint presentation using the <a href=\\\"https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview\\\" style=\\\"text-decoration:none;\\\">Javascript PowerPoint Library</a>. </div><div id=\\\"description\\\"><p>This sample demonstrates how to create a PowerPoint presentation with multiple slides containing text, images, and tables.</p><p><strong>Key Features</strong></p><ul><li><strong>Add slides</strong> - Add slides to a presentation using built-in slide layouts.</li><li><strong>Add text boxes</strong> - Add and customize text boxes in the slides.</li><li><strong>Add images</strong> - Add images into slides with precise control over positions on slides.</li><li><strong>Add tables</strong> - Add tables with customized rows, columns, and cell content.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/working-with-slide\\\">Working with Slide</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/slide/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/powerpoint/slide/App.vue"
/*!******************************************!*\
  !*** ./Samples/powerpoint/slide/App.vue ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_d6ef1c9a_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=d6ef1c9a&ts=true */ \"./Samples/powerpoint/slide/App.vue?vue&type=template&id=d6ef1c9a&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/powerpoint/slide/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_d6ef1c9a_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/powerpoint/slide/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/slide/App.vue?\n}");

/***/ },

/***/ "./Samples/powerpoint/slide/App.vue?vue&type=script&lang=ts"
/*!******************************************************************!*\
  !*** ./Samples/powerpoint/slide/App.vue?vue&type=script&lang=ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/slide/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/slide/App.vue?\n}");

/***/ },

/***/ "./Samples/powerpoint/slide/App.vue?vue&type=template&id=d6ef1c9a&ts=true"
/*!********************************************************************************!*\
  !*** ./Samples/powerpoint/slide/App.vue?vue&type=template&id=d6ef1c9a&ts=true ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_d6ef1c9a_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_d6ef1c9a_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=d6ef1c9a&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/slide/App.vue?vue&type=template&id=d6ef1c9a&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/slide/App.vue?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"powerpoint/slide/main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(self["webpackChunkej2_document_processing_vue_samples"]) ? self["webpackChunkej2_document_processing_vue_samples"] : (self["webpackChunkej2_document_processing_vue_samples"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/powerpoint/slide/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;