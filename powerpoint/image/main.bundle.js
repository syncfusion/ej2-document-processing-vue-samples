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

/***/ "./Samples/powerpoint/image/main.js"
/*!******************************************!*\
  !*** ./Samples/powerpoint/image/main.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/powerpoint/image/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/image/main.js?\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/image/App.vue?vue&type=script&lang=ts"
/*!*****************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/image/App.vue?vue&type=script&lang=ts ***!
  \*****************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-buttons */ \"./node_modules/@syncfusion/ej2-buttons/index.js\");\n/* harmony import */ var _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @syncfusion/ej2-pptx */ \"./node_modules/@syncfusion/ej2-pptx/index.js\");\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({\n    name: 'ImageInPowerPoint',\n    setup: function () {\n        // Image URL constants\n        var IMAGE_URL1 = 'https://document.syncfusion.com/content/powerpoint-resources/intro.png';\n        var IMAGE_URL2 = 'https://document.syncfusion.com/content/powerpoint-resources/model.png';\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {\n            var btn = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__.Button();\n            btn.appendTo('#imageBtn');\n            btn.element.onclick = function () {\n                void createAndDownloadImagePresentation();\n            };\n        });\n        /**\n         * Fetches image data from URL and converts to Uint8Array\n         * @param url - The URL of the image to fetch\n         * @returns Promise containing the image data as Uint8Array\n         */\n        function fetchBytes(url) {\n            return __awaiter(this, void 0, void 0, function () {\n                var response, _a;\n                return __generator(this, function (_b) {\n                    switch (_b.label) {\n                        case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];\n                        case 1:\n                            response = _b.sent();\n                            if (!response.ok) {\n                                throw new Error(\"Failed to load \".concat(url, \": \").concat(response.status, \" \").concat(response.statusText));\n                            }\n                            _a = Uint8Array.bind;\n                            return [4 /*yield*/, response.arrayBuffer()];\n                        case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];\n                    }\n                });\n            });\n        }\n        /**\n         * Creates and downloads a PowerPoint presentation with images\n         */\n        function createAndDownloadImagePresentation() {\n            var _a, _b, _c, _d, _e, _f;\n            return __awaiter(this, void 0, void 0, function () {\n                var imageBytes1, imageBytes2, presentation, slide1, heading, paragraphs, paragraph, subheading, paragraphs1, paragraph1, slide2, heading3, imgW, imgH, descriptionBox, descPara, descParagraph;\n                return __generator(this, function (_g) {\n                    switch (_g.label) {\n                        case 0: return [4 /*yield*/, fetchBytes(IMAGE_URL1)];\n                        case 1:\n                            imageBytes1 = _g.sent();\n                            return [4 /*yield*/, fetchBytes(IMAGE_URL2)];\n                        case 2:\n                            imageBytes2 = _g.sent();\n                            presentation = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.Presentation.create();\n                            slide1 = presentation.slides.add({ layout: _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.SlideLayoutType.Blank });\n                            // Add image to slide 1 (fully fitted to the slide)\n                            slide1.shapes.addPicture({\n                                data: imageBytes1,\n                                name: 'Cover Image',\n                                bounds: { x: 0, y: 0, width: 960, height: 540 }\n                            });\n                            heading = slide1.shapes.addTextBox({\n                                name: 'Title',\n                                bounds: { x: 265, y: 191, width: 480, height: 36 }\n                            });\n                            heading.addText('Adventure Works', { bold: true, fontSize: 40, color: '#ffffff' });\n                            paragraphs = (_b = (_a = heading.textBody) === null || _a === void 0 ? void 0 : _a.paragraphs) !== null && _b !== void 0 ? _b : [];\n                            paragraph = paragraphs[paragraphs.length - 1];\n                            if (paragraph !== undefined) {\n                                paragraph.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Center;\n                            }\n                            subheading = slide1.shapes.addTextBox({\n                                name: 'Subtitle',\n                                bounds: { x: 265, y: 234, width: 480, height: 60 }\n                            });\n                            subheading.addText('A brief presentation', { fontSize: 10, color: '#ffffff' });\n                            paragraphs1 = (_d = (_c = subheading.textBody) === null || _c === void 0 ? void 0 : _c.paragraphs) !== null && _d !== void 0 ? _d : [];\n                            paragraph1 = paragraphs1[paragraphs1.length - 1];\n                            if (paragraph1 !== undefined) {\n                                paragraph1.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Left;\n                            }\n                            slide2 = presentation.slides.add({ layout: _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.SlideLayoutType.Blank });\n                            heading3 = slide2.shapes.addTextBox({\n                                name: 'Heading',\n                                bounds: { x: 40, y: 24, width: 300, height: 50 }\n                            });\n                            heading3.addText('Our business model', { bold: true, fontSize: 30 });\n                            imgW = 700;\n                            imgH = (306 / 1055) * imgW;\n                            slide2.shapes.addPicture({\n                                data: imageBytes2,\n                                name: 'Center Image',\n                                bounds: {\n                                    x: 130,\n                                    y: 100,\n                                    width: imgW,\n                                    height: imgH\n                                }\n                            });\n                            descriptionBox = slide2.shapes.addTextBox({\n                                name: 'Description',\n                                bounds: { x: 100, y: 330, width: 760, height: 150 }\n                            });\n                            descriptionBox.addText('Our business model focuses on sustainable practices and customer-centric innovation. We leverage cutting-edge technology to deliver exceptional value.', { fontSize: 14, color: '#333333' });\n                            descPara = (_f = (_e = descriptionBox.textBody) === null || _e === void 0 ? void 0 : _e.paragraphs) !== null && _f !== void 0 ? _f : [];\n                            descParagraph = descPara[descPara.length - 1];\n                            if (descParagraph !== undefined) {\n                                descParagraph.horizontalAlignment = _syncfusion_ej2_pptx__WEBPACK_IMPORTED_MODULE_2__.HorizontalAlignmentType.Left;\n                            }\n                            // Save the presentation\n                            return [4 /*yield*/, presentation.save('Image.pptx')];\n                        case 3:\n                            // Save the presentation\n                            _g.sent();\n                            return [2 /*return*/];\n                    }\n                });\n            });\n        }\n        return {};\n    }\n}));\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/image/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/image/App.vue?vue&type=template&id=fe5ad946&ts=true"
/*!*****************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/image/App.vue?vue&type=template&id=fe5ad946&ts=true ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n    return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(\" Main control section for the image sample. \"),\n        _cache[0] || (_cache[0] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"control-section\\\"><div class=\\\"tablediv\\\" style=\\\"font-size:14px;\\\"><div class=\\\"rowdiv\\\"><div class=\\\"celldiv\\\"><table style=\\\"width:100%;\\\"><!-- Provides description for image generation. --><tr><td> Click the button to view a PowerPoint presentation generated with images. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document. </td></tr><tr><td align=\\\"left\\\"><br><input id=\\\"imageBtn\\\" class=\\\"e-btn\\\" value=\\\"Create Presentation\\\" style=\\\"width:150px;text-transform:capitalize;\\\" type=\\\"button\\\"></td></tr></table></div></div></div></div>\", 1)),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(\" Provides a short description of the sample. \"),\n        _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { id: \"action-description\" }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\" This sample demonstrates how to create a PowerPoint presentation with images from scratch using the \"),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"a\", {\n                    href: \"https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview\",\n                    style: { \"text-decoration\": \"none\" }\n                }, \"Javascript PowerPoint Library\"),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\". \")\n            ])\n        ], -1 /* HOISTED */)),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(\" Provides detailed information about the sample features. \"),\n        _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"description\\\"><p> This sample demonstrates how to create a PowerPoint presentation from scratch and add images to the PowerPoint slides. </p><!-- Lists the primary features supported by images. --><p><strong>Key Features</strong></p><ul><li><strong>Create presentation from scratch</strong> - Create PowerPoint presentations programmatically using an intuitive object model. </li><li><strong>Add images</strong> - Insert images into slides with precise control over bounds and positioning. </li><li><strong>Customize slide layouts</strong> - Use different slide layouts including blank layouts for full customization. </li><li><strong>Add text overlays</strong> - Combine images with text boxes for enhanced visual presentation. </li><li><strong>Text formatting</strong> - Apply formatting such as font size, color, bold, and alignment to text elements. </li></ul></div>\", 1))\n    ]));\n}\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/image/App.vue?./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/powerpoint/image/App.vue"
/*!******************************************!*\
  !*** ./Samples/powerpoint/image/App.vue ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_fe5ad946_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=fe5ad946&ts=true */ \"./Samples/powerpoint/image/App.vue?vue&type=template&id=fe5ad946&ts=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=ts */ \"./Samples/powerpoint/image/App.vue?vue&type=script&lang=ts\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_fe5ad946_ts_true__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/powerpoint/image/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/image/App.vue?\n}");

/***/ },

/***/ "./Samples/powerpoint/image/App.vue?vue&type=script&lang=ts"
/*!******************************************************************!*\
  !*** ./Samples/powerpoint/image/App.vue?vue&type=script&lang=ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=ts */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/image/App.vue?vue&type=script&lang=ts\");\n \n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/image/App.vue?\n}");

/***/ },

/***/ "./Samples/powerpoint/image/App.vue?vue&type=template&id=fe5ad946&ts=true"
/*!********************************************************************************!*\
  !*** ./Samples/powerpoint/image/App.vue?vue&type=template&id=fe5ad946&ts=true ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_fe5ad946_ts_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_ts_loader_index_js_clonedRuleSet_1_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_fe5ad946_ts_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/ts-loader/index.js??clonedRuleSet-1!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=fe5ad946&ts=true */ \"./node_modules/ts-loader/index.js??clonedRuleSet-1!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/powerpoint/image/App.vue?vue&type=template&id=fe5ad946&ts=true\");\n\n\n//# sourceURL=webpack://ej2-document-processing-vue-samples/./Samples/powerpoint/image/App.vue?\n}");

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
/******/ 			"powerpoint/image/main": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/powerpoint/image/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;