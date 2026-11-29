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

/***/ "./Samples/pdf/bullets-and-lists/main.js"
/*!***********************************************!*\
  !*** ./Samples/pdf/bullets-and-lists/main.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/pdf/bullets-and-lists/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/bullets-and-lists/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/bullets-and-lists/App.vue?vue&type=script&lang=ts"
/*!**********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/bullets-and-lists/App.vue?vue&type=script&lang=ts ***!
  \**********************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-pdf */ \"./node_modules/@syncfusion/ej2-pdf/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: 'BulletsAndListsPdf',\n    setup: function () {\n        var _this = this;\n        // Component state\n        var button = null;\n        // Fetch image and convert to binary array\n        function fetchImageAsUint8Array(url) {\n            return __awaiter(this, void 0, void 0, function () {\n                var response, arrayBuffer;\n                return __generator(this, function (_a) {\n                    switch (_a.label) {\n                        case 0: return [4 /*yield*/, fetch(url)];\n                        case 1:\n                            response = _a.sent();\n                            if (!response.ok) {\n                                throw new Error(\"Failed to fetch the image from \".concat(url, \": \").concat(response.status, \" \").concat(response.statusText));\n                            }\n                            return [4 /*yield*/, response.arrayBuffer()];\n                        case 2:\n                            arrayBuffer = _a.sent();\n                            return [2 /*return*/, new Uint8Array(arrayBuffer)];\n                    }\n                });\n            });\n        }\n        // Main PDF generation function\n        function createPdf() {\n            return __awaiter(this, void 0, void 0, function () {\n                var pdf, page_1, pageWidth_1, pageHeight, contentWidth_1, titleFont, subtitleFont, sectionFont_1, listFont, nestedListFont, badgeFont_1, footerFont, whiteBrush_1, blackBrush, darkBlueBrush_1, tealBrush_1, darkGrayBrush, pageBackgroundBrush, headerBackgroundBrush, lightTealBrush, paleBlueBrush, footerBackgroundBrush, decorativeTealBrush, decorativeBlueBrush, borderPen_1, badgePen_1, listFormat, sectionGap, sectionHeadingHeight_1, drawSectionHeading, currentY, preparationItems, preparationList, preparationResult, packingCategories, packingList, documentList, clothingList, technologyList, packingResult, responsibleTravelItems, imageData, markerImage, markerSize, markerX, textX, itemHeight, index, item, error_1, fallbackList, fallbackResult, error_2;\n                return __generator(this, function (_a) {\n                    switch (_a.label) {\n                        case 0:\n                            if (button)\n                                button.disabled = true;\n                            pdf = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfDocument();\n                            _a.label = 1;\n                        case 1:\n                            _a.trys.push([1, 6, 7, 8]);\n                            page_1 = pdf.addPage();\n                            pageWidth_1 = page_1.graphics.clientSize.width;\n                            pageHeight = page_1.graphics.clientSize.height;\n                            contentWidth_1 = pageWidth_1 - 70;\n                            titleFont = pdf.embedFont(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontFamily.helvetica, 20, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontStyle.bold);\n                            subtitleFont = pdf.embedFont(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontFamily.helvetica, 10, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontStyle.regular);\n                            sectionFont_1 = pdf.embedFont(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontFamily.helvetica, 12, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontStyle.bold);\n                            listFont = pdf.embedFont(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontFamily.helvetica, 10, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontStyle.regular);\n                            nestedListFont = pdf.embedFont(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontFamily.helvetica, 9, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontStyle.italic);\n                            badgeFont_1 = pdf.embedFont(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontFamily.helvetica, 8, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontStyle.bold);\n                            footerFont = pdf.embedFont(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontFamily.helvetica, 8, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfFontStyle.italic);\n                            whiteBrush_1 = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 255, g: 255, b: 255 });\n                            blackBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 0, g: 0, b: 0 });\n                            darkBlueBrush_1 = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 24, g: 74, b: 124 });\n                            tealBrush_1 = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 0, g: 121, b: 107 });\n                            darkGrayBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 55, g: 55, b: 55 });\n                            pageBackgroundBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 248, g: 251, b: 250 });\n                            headerBackgroundBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 19, g: 78, b: 94 });\n                            lightTealBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 223, g: 242, b: 239 });\n                            paleBlueBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 230, g: 240, b: 248 });\n                            footerBackgroundBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 231, g: 243, b: 241 });\n                            decorativeTealBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 26, g: 148, b: 132 });\n                            decorativeBlueBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBrush({ r: 54, g: 116, b: 166 });\n                            borderPen_1 = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfPen({ r: 195, g: 219, b: 216 }, 0.75);\n                            badgePen_1 = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfPen({ r: 0, g: 121, b: 107 }, 0.5);\n                            // Draw page background and header\n                            page_1.graphics.drawRectangle({ x: 0, y: 0, width: pageWidth_1, height: pageHeight }, pageBackgroundBrush);\n                            page_1.graphics.drawRectangle({ x: 0, y: 0, width: pageWidth_1, height: 100 }, headerBackgroundBrush);\n                            page_1.graphics.drawRectangle({ x: 0, y: 100, width: 8, height: pageHeight - 100 }, decorativeTealBrush);\n                            // Draw decorative header circles\n                            page_1.graphics.drawEllipse({ x: pageWidth_1 - 88, y: -28, width: 112, height: 112 }, decorativeTealBrush);\n                            page_1.graphics.drawEllipse({ x: pageWidth_1 - 51, y: 48, width: 46, height: 46 }, decorativeBlueBrush);\n                            page_1.graphics.drawEllipse({ x: pageWidth_1 - 112, y: 63, width: 21, height: 21 }, lightTealBrush);\n                            // Draw accent line below header\n                            page_1.graphics.drawRectangle({ x: 8, y: 100, width: pageWidth_1 - 8, height: 4 }, decorativeTealBrush);\n                            // Add header text content\n                            page_1.graphics.drawString('SMART TRAVEL PLANNER', titleFont, { x: 28, y: 22, width: pageWidth_1 - 155, height: 28 }, whiteBrush_1);\n                            page_1.graphics.drawString('Plan with confidence. Pack with purpose. Travel responsibly.', subtitleFont, { x: 29, y: 58, width: pageWidth_1 - 175, height: 20 }, lightTealBrush);\n                            listFormat = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfStringFormat();\n                            listFormat.lineSpacing = 4;\n                            sectionGap = 10;\n                            sectionHeadingHeight_1 = 24;\n                            drawSectionHeading = function (sectionNumber, sectionTitle, y, backgroundBrush) {\n                                page_1.graphics.drawRoundedRectangle({ x: 25, y: y, width: pageWidth_1 - 50, height: sectionHeadingHeight_1 }, 5, borderPen_1, backgroundBrush);\n                                page_1.graphics.drawRoundedRectangle({ x: 30, y: y + 4, width: 28, height: 16 }, 4, badgePen_1, tealBrush_1);\n                                page_1.graphics.drawString(sectionNumber, badgeFont_1, { x: 37, y: y + 7, width: 17, height: 10 }, whiteBrush_1);\n                                page_1.graphics.drawString(sectionTitle, sectionFont_1, { x: 67, y: y + 5, width: contentWidth_1 - 45, height: 16 }, darkBlueBrush_1);\n                            };\n                            currentY = 120;\n                            // Section 1: Before You Travel with ordered list\n                            drawSectionHeading('01', 'Before You Travel', currentY, paleBlueBrush);\n                            currentY += sectionHeadingHeight_1 + 8;\n                            preparationItems = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfListItemCollection([\n                                'Choose the destination and confirm the travel dates.',\n                                'Prepare a realistic budget for transport, accommodation, food, and activities.',\n                                'Book transportation and accommodation in advance.',\n                                'Verify identification documents, permits, and destination requirements.',\n                                'Create a flexible itinerary and share it with a trusted contact.'\n                            ]);\n                            preparationList = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfOrderedList(preparationItems, {\n                                brush: blackBrush,\n                                font: listFont,\n                                format: listFormat,\n                                indent: 15,\n                                textIndent: 10,\n                                style: _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfNumberStyle.numeric\n                            });\n                            preparationResult = preparationList.draw(page_1, {\n                                x: 42,\n                                y: currentY,\n                                width: pageWidth_1 - 72,\n                                height: pageHeight - currentY\n                            });\n                            currentY = preparationResult.bounds.y + preparationResult.bounds.height + sectionGap;\n                            // Section 2: Packing Essentials with nested unordered lists\n                            drawSectionHeading('02', 'Packing Essentials', currentY, lightTealBrush);\n                            currentY += sectionHeadingHeight_1 + 8;\n                            packingCategories = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfListItemCollection([\n                                'Travel documents',\n                                'Clothing and personal items',\n                                'Technology and accessories'\n                            ]);\n                            packingList = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedList(packingCategories, {\n                                brush: blackBrush,\n                                font: listFont,\n                                format: listFormat,\n                                indent: 15,\n                                textIndent: 10,\n                                style: _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedListStyle.disk\n                            });\n                            documentList = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedList(new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfListItemCollection([\n                                'Passport, identification card, and required permits',\n                                'Transportation and accommodation confirmations',\n                                'Emergency contacts and travel insurance details'\n                            ]), {\n                                brush: darkGrayBrush,\n                                font: nestedListFont,\n                                format: listFormat,\n                                indent: 22,\n                                textIndent: 10,\n                                style: _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedListStyle.circle\n                            });\n                            packingList.items.at(0).subList = documentList;\n                            clothingList = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedList(new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfListItemCollection([\n                                'Weather-appropriate and comfortable clothing',\n                                'Reusable water bottle and personal care essentials',\n                                'Compact first-aid supplies and required medication'\n                            ]), {\n                                brush: darkGrayBrush,\n                                font: nestedListFont,\n                                format: listFormat,\n                                indent: 22,\n                                textIndent: 10,\n                                style: _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedListStyle.circle\n                            });\n                            packingList.items.at(1).subList = clothingList;\n                            technologyList = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedList(new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfListItemCollection([\n                                'Mobile phone, charger, and portable power bank',\n                                'Universal travel adapter and charging cables',\n                                'Offline maps, digital tickets, and document backups'\n                            ]), {\n                                brush: darkGrayBrush,\n                                font: nestedListFont,\n                                format: listFormat,\n                                indent: 22,\n                                textIndent: 10,\n                                style: _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedListStyle.circle\n                            });\n                            packingList.items.at(2).subList = technologyList;\n                            packingResult = packingList.draw(page_1, {\n                                x: 42,\n                                y: currentY,\n                                width: pageWidth_1 - 72,\n                                height: pageHeight - currentY\n                            });\n                            currentY = packingResult.bounds.y + packingResult.bounds.height + sectionGap;\n                            // Section 3: Travel Responsibly with custom image markers\n                            drawSectionHeading('03', 'Travel Responsibly', currentY, paleBlueBrush);\n                            currentY += sectionHeadingHeight_1 + 8;\n                            responsibleTravelItems = [\n                                'Support local businesses, guides, markets, and community-based experiences.',\n                                'Carry reusable essentials and avoid unnecessary single-use items.',\n                                'Respect local customs, public spaces, wildlife, and natural environments.',\n                                'Use public transportation, shared mobility, or walking whenever practical.'\n                            ];\n                            _a.label = 2;\n                        case 2:\n                            _a.trys.push([2, 4, , 5]);\n                            return [4 /*yield*/, fetchImageAsUint8Array('https://document.syncfusion.com/content/pdf-resources/Travel-Marker.png')];\n                        case 3:\n                            imageData = _a.sent();\n                            markerImage = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfBitmap(imageData);\n                            markerSize = 16;\n                            markerX = 46;\n                            textX = 70;\n                            itemHeight = 25;\n                            // Draw items with custom image marker\n                            for (index = 0; index < responsibleTravelItems.length; index++) {\n                                item = responsibleTravelItems[index];\n                                page_1.graphics.drawImage(markerImage, { x: markerX, y: currentY, width: markerSize, height: markerSize });\n                                page_1.graphics.drawString(item, listFont, { x: textX, y: currentY, width: pageWidth_1 - textX - 24, height: itemHeight }, blackBrush);\n                                currentY += itemHeight;\n                            }\n                            return [3 /*break*/, 5];\n                        case 4:\n                            error_1 = _a.sent();\n                            // Fallback: use default disk marker if image fails to load\n                            console.warn('The custom list marker could not be loaded. The default disk marker will be used.', error_1);\n                            fallbackList = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedList(new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfListItemCollection(responsibleTravelItems), {\n                                brush: blackBrush,\n                                font: listFont,\n                                format: listFormat,\n                                indent: 18,\n                                textIndent: 12,\n                                style: _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__.PdfUnorderedListStyle.disk\n                            });\n                            fallbackResult = fallbackList.draw(page_1, {\n                                x: 42,\n                                y: currentY,\n                                width: pageWidth_1 - 72,\n                                height: pageHeight - currentY\n                            });\n                            currentY = fallbackResult.bounds.y + fallbackResult.bounds.height;\n                            return [3 /*break*/, 5];\n                        case 5:\n                            // Draw footer section\n                            page_1.graphics.drawRectangle({ x: 8, y: pageHeight - 42, width: pageWidth_1 - 8, height: 42 }, footerBackgroundBrush);\n                            page_1.graphics.drawRectangle({ x: 8, y: pageHeight - 42, width: pageWidth_1 - 8, height: 1 }, decorativeTealBrush);\n                            page_1.graphics.drawString('Good planning creates more time for meaningful experiences.', footerFont, { x: 28, y: pageHeight - 27, width: pageWidth_1 - 90, height: 15 }, darkBlueBrush_1);\n                            // Save generated PDF\n                            pdf.save('SmartTravelPlanner.pdf');\n                            return [3 /*break*/, 8];\n                        case 6:\n                            error_2 = _a.sent();\n                            console.error('An error occurred while generating the PDF document.', error_2);\n                            return [3 /*break*/, 8];\n                        case 7:\n                            pdf.destroy();\n                            if (button)\n                                button.disabled = false;\n                            return [7 /*endfinally*/];\n                        case 8: return [2 /*return*/];\n                    }\n                });\n            });\n        }\n        // Initialize button on component mount\n        ;(0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            button = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            button.appendTo('#successbtn');\n            button.element.onclick = function () { return __awaiter(_this, void 0, void 0, function () {\n                return __generator(this, function (_a) {\n                    switch (_a.label) {\n                        case 0: return [4 /*yield*/, createPdf()];\n                        case 1:\n                            _a.sent();\n                            return [2 /*return*/];\n                    }\n                });\n            }); };\n        });\n        // Cleanup on component unmount\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeUnmount)(function () {\n            if (button) {\n                button.destroy();\n                button = null;\n            }\n        });\n        return {};\n    }\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/bullets-and-lists/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/bullets-and-lists/App.vue?vue&type=template&id=2b2d8b58&ts=true"
/*!**********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/bullets-and-lists/App.vue?vue&type=template&id=2b2d8b58&ts=true ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, _cache[0] || (_cache[0] = [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table width=\\\"100%\\\"><tbody><tr><td> Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document. </td></tr><tr><td align=\\\"left\\\"><br><input type=\\\"submit\\\" id=\\\"successbtn\\\" class=\\\"e-btn\\\" value=\\\"Generate PDF\\\" style=\\\"width:150px;text-transform:capitalize;\\\"></td></tr></tbody></table></div></div></div></div><div id=\\\"action-description\\\"><p> This sample demonstrates how to list the content in <a href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists\\\" style=\\\"text-decoration:none;\\\">ordered and unordered list</a>. The ordered list can be number or alphabets and the unordered list can be bullets, circles, and disks. </p></div><div id=\\\"description\\\"><p>This sample demonstrates the list and bullet formatting features of the Syncfusion JavaScript PDF Library. It showcases creating ordered lists (with numeric, alphabetic, and roman numeral formats), unordered lists (with bullet, circle, and image markers), and complex nested list structures.</p><p><strong>Key Features</strong></p><ul><li><strong>Ordered lists</strong> - Create numbered lists with various numbering formats including numeric (1, 2, 3), uppercase letters (A, B, C), lowercase letters (a, b, c), uppercase roman numerals (I, II, III), and lowercase roman numerals (i, ii, iii).</li><li><strong>Unordered lists</strong> - Create bulleted lists with different marker styles including bullets (•), circles (○), and disks (■) for visual content organization.</li><li><strong>Nested list structures</strong> - Build multi-level nested lists with parent-child relationships for hierarchical content representation.</li><li><strong>Custom list formatting</strong> - Apply custom fonts, colors, sizes, and spacing to list items for enhanced visual presentation.</li><li><strong>List indentation and spacing</strong> - Control indentation levels and spacing between list items for better readability.</li><li><strong>Mixed list types</strong> - Combine ordered and unordered lists within the same document for flexible content organization.</li></ul><p><strong>Documentation Links</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists\\\">Lists</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists#ordered-lists\\\">Creating Ordered Lists</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists#unordered-lists\\\">Creating Unordered Lists</a></li><li><a target=\\\"_blank\\\" href=\\\"https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists#nested-lists\\\">Creating Nested Lists</a></li></ul><p><strong>More Resources</strong></p><ul><li><a target=\\\"_blank\\\" href=\\\"https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview\\\">JavaScript PDF Library API Reference</a></li><li><a target=\\\"_blank\\\" href=\\\"https://www.syncfusion.com/document-sdk/javascript-pdf-library\\\">JavaScript PDF Library Overview</a></li></ul></div>\", 3)\n    ])));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/bullets-and-lists/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/pdf/bullets-and-lists/App.vue"
/*!***********************************************!*\
  !*** ./Samples/pdf/bullets-and-lists/App.vue ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_2b2d8b58_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=2b2d8b58&ts=true */ \"./Samples/pdf/bullets-and-lists/App.vue?vue&type=template&id=2b2d8b58&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/pdf/bullets-and-lists/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_2b2d8b58_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/pdf/bullets-and-lists/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/bullets-and-lists/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/bullets-and-lists/App.vue?vue&type=script&lang=ts"
/*!***********************************************************************!*\
  !*** ./Samples/pdf/bullets-and-lists/App.vue?vue&type=script&lang=ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/bullets-and-lists/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/bullets-and-lists/App.vue?\n}");

/***/ },

/***/ "./Samples/pdf/bullets-and-lists/App.vue?vue&type=template&id=2b2d8b58&ts=true"
/*!*************************************************************************************!*\
  !*** ./Samples/pdf/bullets-and-lists/App.vue?vue&type=template&id=2b2d8b58&ts=true ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_2b2d8b58_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_2b2d8b58_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=2b2d8b58&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdf/bullets-and-lists/App.vue?vue&type=template&id=2b2d8b58&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/pdf/bullets-and-lists/App.vue?\n}");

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
/******/ 			"pdf/bullets-and-lists/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/pdf/bullets-and-lists/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;