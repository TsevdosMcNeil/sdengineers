/*!
  * Understrap v1.1.0 (https://understrap.com)
  * Copyright 2013-2026 The Understrap Authors (https://github.com/understrap/understrap/graphs/contributors)
  * Licensed under GPL (http://www.gnu.org/licenses/old-licenses/gpl-2.0.en.html)
  */
(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('vue')) :
	typeof define === 'function' && define.amd ? define(['exports', 'vue'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.understrap = {}, global.Vue));
})(this, (function (exports, Vue) { 'use strict';

	function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

	var Vue__default = /*#__PURE__*/_interopDefaultLegacy(Vue);

	var commonjsGlobal$1 = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

	function getAugmentedNamespace(n) {
		if (n.__esModule) return n;
		var a = Object.defineProperty({}, '__esModule', {value: true});
		Object.keys(n).forEach(function (k) {
			var d = Object.getOwnPropertyDescriptor(n, k);
			Object.defineProperty(a, k, d.get ? d : {
				enumerable: true,
				get: function () {
					return n[k];
				}
			});
		});
		return a;
	}

	var alert$1 = {exports: {}};

	var baseComponent = {exports: {}};

	var data = {exports: {}};

	/*!
	  * Bootstrap data.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory() ;
	})(commonjsGlobal$1, (function () {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap dom/data.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */

	  /**
	   * Constants
	   */

	  const elementMap = new Map();
	  const data = {
	    set(element, key, instance) {
	      if (!elementMap.has(element)) {
	        elementMap.set(element, new Map());
	      }
	      const instanceMap = elementMap.get(element);

	      // make it clear we only want one instance per element
	      // can be removed later when multiple key/instances are fine to be used
	      if (!instanceMap.has(key) && instanceMap.size !== 0) {
	        // eslint-disable-next-line no-console
	        console.error(`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(instanceMap.keys())[0]}.`);
	        return;
	      }
	      instanceMap.set(key, instance);
	    },
	    get(element, key) {
	      if (elementMap.has(element)) {
	        return elementMap.get(element).get(key) || null;
	      }
	      return null;
	    },
	    remove(element, key) {
	      if (!elementMap.has(element)) {
	        return;
	      }
	      const instanceMap = elementMap.get(element);
	      instanceMap.delete(key);

	      // free up element references if there are no instances left for an element
	      if (instanceMap.size === 0) {
	        elementMap.delete(element);
	      }
	    }
	  };

	  return data;

	}));

	}(data));

	var eventHandler = {exports: {}};

	var util = {exports: {}};

	/*!
	  * Bootstrap index.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  factory(exports) ;
	})(commonjsGlobal$1, (function (exports) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/index.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */

	  const MAX_UID = 1000000;
	  const MILLISECONDS_MULTIPLIER = 1000;
	  const TRANSITION_END = 'transitionend';

	  /**
	   * Properly escape IDs selectors to handle weird IDs
	   * @param {string} selector
	   * @returns {string}
	   */
	  const parseSelector = selector => {
	    if (selector && window.CSS && window.CSS.escape) {
	      // document.querySelector needs escaping to handle IDs (html5+) containing for instance /
	      selector = selector.replace(/#([^\s"#']+)/g, (match, id) => `#${CSS.escape(id)}`);
	    }
	    return selector;
	  };

	  // Shout-out Angus Croll (https://goo.gl/pxwQGp)
	  const toType = object => {
	    if (object === null || object === undefined) {
	      return `${object}`;
	    }
	    return Object.prototype.toString.call(object).match(/\s([a-z]+)/i)[1].toLowerCase();
	  };

	  /**
	   * Public Util API
	   */

	  const getUID = prefix => {
	    do {
	      prefix += Math.floor(Math.random() * MAX_UID);
	    } while (document.getElementById(prefix));
	    return prefix;
	  };
	  const getTransitionDurationFromElement = element => {
	    if (!element) {
	      return 0;
	    }

	    // Get transition-duration of the element
	    let {
	      transitionDuration,
	      transitionDelay
	    } = window.getComputedStyle(element);
	    const floatTransitionDuration = Number.parseFloat(transitionDuration);
	    const floatTransitionDelay = Number.parseFloat(transitionDelay);

	    // Return 0 if element or transition duration is not found
	    if (!floatTransitionDuration && !floatTransitionDelay) {
	      return 0;
	    }

	    // If multiple durations are defined, take the first
	    transitionDuration = transitionDuration.split(',')[0];
	    transitionDelay = transitionDelay.split(',')[0];
	    return (Number.parseFloat(transitionDuration) + Number.parseFloat(transitionDelay)) * MILLISECONDS_MULTIPLIER;
	  };
	  const triggerTransitionEnd = element => {
	    element.dispatchEvent(new Event(TRANSITION_END));
	  };
	  const isElement = object => {
	    if (!object || typeof object !== 'object') {
	      return false;
	    }
	    if (typeof object.jquery !== 'undefined') {
	      object = object[0];
	    }
	    return typeof object.nodeType !== 'undefined';
	  };
	  const getElement = object => {
	    // it's a jQuery object or a node element
	    if (isElement(object)) {
	      return object.jquery ? object[0] : object;
	    }
	    if (typeof object === 'string' && object.length > 0) {
	      return document.querySelector(parseSelector(object));
	    }
	    return null;
	  };
	  const isVisible = element => {
	    if (!isElement(element) || element.getClientRects().length === 0) {
	      return false;
	    }
	    const elementIsVisible = getComputedStyle(element).getPropertyValue('visibility') === 'visible';
	    // Handle `details` element as its content may falsie appear visible when it is closed
	    const closedDetails = element.closest('details:not([open])');
	    if (!closedDetails) {
	      return elementIsVisible;
	    }
	    if (closedDetails !== element) {
	      const summary = element.closest('summary');
	      if (summary && summary.parentNode !== closedDetails) {
	        return false;
	      }
	      if (summary === null) {
	        return false;
	      }
	    }
	    return elementIsVisible;
	  };
	  const isDisabled = element => {
	    if (!element || element.nodeType !== Node.ELEMENT_NODE) {
	      return true;
	    }
	    if (element.classList.contains('disabled')) {
	      return true;
	    }
	    if (typeof element.disabled !== 'undefined') {
	      return element.disabled;
	    }
	    return element.hasAttribute('disabled') && element.getAttribute('disabled') !== 'false';
	  };
	  const findShadowRoot = element => {
	    if (!document.documentElement.attachShadow) {
	      return null;
	    }

	    // Can find the shadow root otherwise it'll return the document
	    if (typeof element.getRootNode === 'function') {
	      const root = element.getRootNode();
	      return root instanceof ShadowRoot ? root : null;
	    }
	    if (element instanceof ShadowRoot) {
	      return element;
	    }

	    // when we don't find a shadow root
	    if (!element.parentNode) {
	      return null;
	    }
	    return findShadowRoot(element.parentNode);
	  };
	  const noop = () => {};

	  /**
	   * Trick to restart an element's animation
	   *
	   * @param {HTMLElement} element
	   * @return void
	   *
	   * @see https://www.harrytheo.com/blog/2021/02/restart-a-css-animation-with-javascript/#restarting-a-css-animation
	   */
	  const reflow = element => {
	    element.offsetHeight; // eslint-disable-line no-unused-expressions
	  };
	  const getjQuery = () => {
	    if (window.jQuery && !document.body.hasAttribute('data-bs-no-jquery')) {
	      return window.jQuery;
	    }
	    return null;
	  };
	  const DOMContentLoadedCallbacks = [];
	  const onDOMContentLoaded = callback => {
	    if (document.readyState === 'loading') {
	      // add listener on the first call when the document is in loading state
	      if (!DOMContentLoadedCallbacks.length) {
	        document.addEventListener('DOMContentLoaded', () => {
	          for (const callback of DOMContentLoadedCallbacks) {
	            callback();
	          }
	        });
	      }
	      DOMContentLoadedCallbacks.push(callback);
	    } else {
	      callback();
	    }
	  };
	  const isRTL = () => document.documentElement.dir === 'rtl';
	  const defineJQueryPlugin = plugin => {
	    onDOMContentLoaded(() => {
	      const $ = getjQuery();
	      /* istanbul ignore if */
	      if ($) {
	        const name = plugin.NAME;
	        const JQUERY_NO_CONFLICT = $.fn[name];
	        $.fn[name] = plugin.jQueryInterface;
	        $.fn[name].Constructor = plugin;
	        $.fn[name].noConflict = () => {
	          $.fn[name] = JQUERY_NO_CONFLICT;
	          return plugin.jQueryInterface;
	        };
	      }
	    });
	  };
	  const execute = (possibleCallback, args = [], defaultValue = possibleCallback) => {
	    return typeof possibleCallback === 'function' ? possibleCallback.call(...args) : defaultValue;
	  };
	  const executeAfterTransition = (callback, transitionElement, waitForTransition = true) => {
	    if (!waitForTransition) {
	      execute(callback);
	      return;
	    }
	    const durationPadding = 5;
	    const emulatedDuration = getTransitionDurationFromElement(transitionElement) + durationPadding;
	    let called = false;
	    const handler = ({
	      target
	    }) => {
	      if (target !== transitionElement) {
	        return;
	      }
	      called = true;
	      transitionElement.removeEventListener(TRANSITION_END, handler);
	      execute(callback);
	    };
	    transitionElement.addEventListener(TRANSITION_END, handler);
	    setTimeout(() => {
	      if (!called) {
	        triggerTransitionEnd(transitionElement);
	      }
	    }, emulatedDuration);
	  };

	  /**
	   * Return the previous/next element of a list.
	   *
	   * @param {array} list    The list of elements
	   * @param activeElement   The active element
	   * @param shouldGetNext   Choose to get next or previous element
	   * @param isCycleAllowed
	   * @return {Element|elem} The proper element
	   */
	  const getNextActiveElement = (list, activeElement, shouldGetNext, isCycleAllowed) => {
	    const listLength = list.length;
	    let index = list.indexOf(activeElement);

	    // if the element does not exist in the list return an element
	    // depending on the direction and if cycle is allowed
	    if (index === -1) {
	      return !shouldGetNext && isCycleAllowed ? list[listLength - 1] : list[0];
	    }
	    index += shouldGetNext ? 1 : -1;
	    if (isCycleAllowed) {
	      index = (index + listLength) % listLength;
	    }
	    return list[Math.max(0, Math.min(index, listLength - 1))];
	  };

	  exports.defineJQueryPlugin = defineJQueryPlugin;
	  exports.execute = execute;
	  exports.executeAfterTransition = executeAfterTransition;
	  exports.findShadowRoot = findShadowRoot;
	  exports.getElement = getElement;
	  exports.getNextActiveElement = getNextActiveElement;
	  exports.getTransitionDurationFromElement = getTransitionDurationFromElement;
	  exports.getUID = getUID;
	  exports.getjQuery = getjQuery;
	  exports.isDisabled = isDisabled;
	  exports.isElement = isElement;
	  exports.isRTL = isRTL;
	  exports.isVisible = isVisible;
	  exports.noop = noop;
	  exports.onDOMContentLoaded = onDOMContentLoaded;
	  exports.parseSelector = parseSelector;
	  exports.reflow = reflow;
	  exports.toType = toType;
	  exports.triggerTransitionEnd = triggerTransitionEnd;

	  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

	}));

	}(util, util.exports));

	/*!
	  * Bootstrap event-handler.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(util.exports) ;
	})(commonjsGlobal$1, (function (index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap dom/event-handler.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const namespaceRegex = /[^.]*(?=\..*)\.|.*/;
	  const stripNameRegex = /\..*/;
	  const stripUidRegex = /::\d+$/;
	  const eventRegistry = {}; // Events storage
	  let uidEvent = 1;
	  const customEvents = {
	    mouseenter: 'mouseover',
	    mouseleave: 'mouseout'
	  };
	  const nativeEvents = new Set(['click', 'dblclick', 'mouseup', 'mousedown', 'contextmenu', 'mousewheel', 'DOMMouseScroll', 'mouseover', 'mouseout', 'mousemove', 'selectstart', 'selectend', 'keydown', 'keypress', 'keyup', 'orientationchange', 'touchstart', 'touchmove', 'touchend', 'touchcancel', 'pointerdown', 'pointermove', 'pointerup', 'pointerleave', 'pointercancel', 'gesturestart', 'gesturechange', 'gestureend', 'focus', 'blur', 'change', 'reset', 'select', 'submit', 'focusin', 'focusout', 'load', 'unload', 'beforeunload', 'resize', 'move', 'DOMContentLoaded', 'readystatechange', 'error', 'abort', 'scroll']);

	  /**
	   * Private methods
	   */

	  function makeEventUid(element, uid) {
	    return uid && `${uid}::${uidEvent++}` || element.uidEvent || uidEvent++;
	  }
	  function getElementEvents(element) {
	    const uid = makeEventUid(element);
	    element.uidEvent = uid;
	    eventRegistry[uid] = eventRegistry[uid] || {};
	    return eventRegistry[uid];
	  }
	  function bootstrapHandler(element, fn) {
	    return function handler(event) {
	      hydrateObj(event, {
	        delegateTarget: element
	      });
	      if (handler.oneOff) {
	        EventHandler.off(element, event.type, fn);
	      }
	      return fn.apply(element, [event]);
	    };
	  }
	  function bootstrapDelegationHandler(element, selector, fn) {
	    return function handler(event) {
	      const domElements = element.querySelectorAll(selector);
	      for (let {
	        target
	      } = event; target && target !== this; target = target.parentNode) {
	        for (const domElement of domElements) {
	          if (domElement !== target) {
	            continue;
	          }
	          hydrateObj(event, {
	            delegateTarget: target
	          });
	          if (handler.oneOff) {
	            EventHandler.off(element, event.type, selector, fn);
	          }
	          return fn.apply(target, [event]);
	        }
	      }
	    };
	  }
	  function findHandler(events, callable, delegationSelector = null) {
	    return Object.values(events).find(event => event.callable === callable && event.delegationSelector === delegationSelector);
	  }
	  function normalizeParameters(originalTypeEvent, handler, delegationFunction) {
	    const isDelegated = typeof handler === 'string';
	    // TODO: tooltip passes `false` instead of selector, so we need to check
	    const callable = isDelegated ? delegationFunction : handler || delegationFunction;
	    let typeEvent = getTypeEvent(originalTypeEvent);
	    if (!nativeEvents.has(typeEvent)) {
	      typeEvent = originalTypeEvent;
	    }
	    return [isDelegated, callable, typeEvent];
	  }
	  function addHandler(element, originalTypeEvent, handler, delegationFunction, oneOff) {
	    if (typeof originalTypeEvent !== 'string' || !element) {
	      return;
	    }
	    let [isDelegated, callable, typeEvent] = normalizeParameters(originalTypeEvent, handler, delegationFunction);

	    // in case of mouseenter or mouseleave wrap the handler within a function that checks for its DOM position
	    // this prevents the handler from being dispatched the same way as mouseover or mouseout does
	    if (originalTypeEvent in customEvents) {
	      const wrapFunction = fn => {
	        return function (event) {
	          if (!event.relatedTarget || event.relatedTarget !== event.delegateTarget && !event.delegateTarget.contains(event.relatedTarget)) {
	            return fn.call(this, event);
	          }
	        };
	      };
	      callable = wrapFunction(callable);
	    }
	    const events = getElementEvents(element);
	    const handlers = events[typeEvent] || (events[typeEvent] = {});
	    const previousFunction = findHandler(handlers, callable, isDelegated ? handler : null);
	    if (previousFunction) {
	      previousFunction.oneOff = previousFunction.oneOff && oneOff;
	      return;
	    }
	    const uid = makeEventUid(callable, originalTypeEvent.replace(namespaceRegex, ''));
	    const fn = isDelegated ? bootstrapDelegationHandler(element, handler, callable) : bootstrapHandler(element, callable);
	    fn.delegationSelector = isDelegated ? handler : null;
	    fn.callable = callable;
	    fn.oneOff = oneOff;
	    fn.uidEvent = uid;
	    handlers[uid] = fn;
	    element.addEventListener(typeEvent, fn, isDelegated);
	  }
	  function removeHandler(element, events, typeEvent, handler, delegationSelector) {
	    const fn = findHandler(events[typeEvent], handler, delegationSelector);
	    if (!fn) {
	      return;
	    }
	    element.removeEventListener(typeEvent, fn, Boolean(delegationSelector));
	    delete events[typeEvent][fn.uidEvent];
	  }
	  function removeNamespacedHandlers(element, events, typeEvent, namespace) {
	    const storeElementEvent = events[typeEvent] || {};
	    for (const [handlerKey, event] of Object.entries(storeElementEvent)) {
	      if (handlerKey.includes(namespace)) {
	        removeHandler(element, events, typeEvent, event.callable, event.delegationSelector);
	      }
	    }
	  }
	  function getTypeEvent(event) {
	    // allow to get the native events from namespaced events ('click.bs.button' --> 'click')
	    event = event.replace(stripNameRegex, '');
	    return customEvents[event] || event;
	  }
	  const EventHandler = {
	    on(element, event, handler, delegationFunction) {
	      addHandler(element, event, handler, delegationFunction, false);
	    },
	    one(element, event, handler, delegationFunction) {
	      addHandler(element, event, handler, delegationFunction, true);
	    },
	    off(element, originalTypeEvent, handler, delegationFunction) {
	      if (typeof originalTypeEvent !== 'string' || !element) {
	        return;
	      }
	      const [isDelegated, callable, typeEvent] = normalizeParameters(originalTypeEvent, handler, delegationFunction);
	      const inNamespace = typeEvent !== originalTypeEvent;
	      const events = getElementEvents(element);
	      const storeElementEvent = events[typeEvent] || {};
	      const isNamespace = originalTypeEvent.startsWith('.');
	      if (typeof callable !== 'undefined') {
	        // Simplest case: handler is passed, remove that listener ONLY.
	        if (!Object.keys(storeElementEvent).length) {
	          return;
	        }
	        removeHandler(element, events, typeEvent, callable, isDelegated ? handler : null);
	        return;
	      }
	      if (isNamespace) {
	        for (const elementEvent of Object.keys(events)) {
	          removeNamespacedHandlers(element, events, elementEvent, originalTypeEvent.slice(1));
	        }
	      }
	      for (const [keyHandlers, event] of Object.entries(storeElementEvent)) {
	        const handlerKey = keyHandlers.replace(stripUidRegex, '');
	        if (!inNamespace || originalTypeEvent.includes(handlerKey)) {
	          removeHandler(element, events, typeEvent, event.callable, event.delegationSelector);
	        }
	      }
	    },
	    trigger(element, event, args) {
	      if (typeof event !== 'string' || !element) {
	        return null;
	      }
	      const $ = index_js.getjQuery();
	      const typeEvent = getTypeEvent(event);
	      const inNamespace = event !== typeEvent;
	      let jQueryEvent = null;
	      let bubbles = true;
	      let nativeDispatch = true;
	      let defaultPrevented = false;
	      if (inNamespace && $) {
	        jQueryEvent = $.Event(event, args);
	        $(element).trigger(jQueryEvent);
	        bubbles = !jQueryEvent.isPropagationStopped();
	        nativeDispatch = !jQueryEvent.isImmediatePropagationStopped();
	        defaultPrevented = jQueryEvent.isDefaultPrevented();
	      }
	      const evt = hydrateObj(new Event(event, {
	        bubbles,
	        cancelable: true
	      }), args);
	      if (defaultPrevented) {
	        evt.preventDefault();
	      }
	      if (nativeDispatch) {
	        element.dispatchEvent(evt);
	      }
	      if (evt.defaultPrevented && jQueryEvent) {
	        jQueryEvent.preventDefault();
	      }
	      return evt;
	    }
	  };
	  function hydrateObj(obj, meta = {}) {
	    for (const [key, value] of Object.entries(meta)) {
	      try {
	        obj[key] = value;
	      } catch (_unused) {
	        Object.defineProperty(obj, key, {
	          configurable: true,
	          get() {
	            return value;
	          }
	        });
	      }
	    }
	    return obj;
	  }

	  return EventHandler;

	}));

	}(eventHandler));

	var config$1 = {exports: {}};

	var manipulator = {exports: {}};

	/*!
	  * Bootstrap manipulator.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory() ;
	})(commonjsGlobal$1, (function () {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap dom/manipulator.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */

	  function normalizeData(value) {
	    if (value === 'true') {
	      return true;
	    }
	    if (value === 'false') {
	      return false;
	    }
	    if (value === Number(value).toString()) {
	      return Number(value);
	    }
	    if (value === '' || value === 'null') {
	      return null;
	    }
	    if (typeof value !== 'string') {
	      return value;
	    }
	    try {
	      return JSON.parse(decodeURIComponent(value));
	    } catch (_unused) {
	      return value;
	    }
	  }
	  function normalizeDataKey(key) {
	    return key.replace(/[A-Z]/g, chr => `-${chr.toLowerCase()}`);
	  }
	  const Manipulator = {
	    setDataAttribute(element, key, value) {
	      element.setAttribute(`data-bs-${normalizeDataKey(key)}`, value);
	    },
	    removeDataAttribute(element, key) {
	      element.removeAttribute(`data-bs-${normalizeDataKey(key)}`);
	    },
	    getDataAttributes(element) {
	      if (!element) {
	        return {};
	      }
	      const attributes = {};
	      const bsKeys = Object.keys(element.dataset).filter(key => key.startsWith('bs') && !key.startsWith('bsConfig'));
	      for (const key of bsKeys) {
	        let pureKey = key.replace(/^bs/, '');
	        pureKey = pureKey.charAt(0).toLowerCase() + pureKey.slice(1);
	        attributes[pureKey] = normalizeData(element.dataset[key]);
	      }
	      return attributes;
	    },
	    getDataAttribute(element, key) {
	      return normalizeData(element.getAttribute(`data-bs-${normalizeDataKey(key)}`));
	    }
	  };

	  return Manipulator;

	}));

	}(manipulator));

	/*!
	  * Bootstrap config.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(manipulator.exports, util.exports) ;
	})(commonjsGlobal$1, (function (Manipulator, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/config.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Class definition
	   */

	  class Config {
	    // Getters
	    static get Default() {
	      return {};
	    }
	    static get DefaultType() {
	      return {};
	    }
	    static get NAME() {
	      throw new Error('You have to implement the static method "NAME", for each component!');
	    }
	    _getConfig(config) {
	      config = this._mergeConfigObj(config);
	      config = this._configAfterMerge(config);
	      this._typeCheckConfig(config);
	      return config;
	    }
	    _configAfterMerge(config) {
	      return config;
	    }
	    _mergeConfigObj(config, element) {
	      const jsonConfig = index_js.isElement(element) ? Manipulator.getDataAttribute(element, 'config') : {}; // try to parse

	      return {
	        ...this.constructor.Default,
	        ...(typeof jsonConfig === 'object' ? jsonConfig : {}),
	        ...(index_js.isElement(element) ? Manipulator.getDataAttributes(element) : {}),
	        ...(typeof config === 'object' ? config : {})
	      };
	    }
	    _typeCheckConfig(config, configTypes = this.constructor.DefaultType) {
	      for (const [property, expectedTypes] of Object.entries(configTypes)) {
	        const value = config[property];
	        const valueType = index_js.isElement(value) ? 'element' : index_js.toType(value);
	        if (!new RegExp(expectedTypes).test(valueType)) {
	          throw new TypeError(`${this.constructor.NAME.toUpperCase()}: Option "${property}" provided type "${valueType}" but expected type "${expectedTypes}".`);
	        }
	      }
	    }
	  }

	  return Config;

	}));

	}(config$1));

	/*!
	  * Bootstrap base-component.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(data.exports, eventHandler.exports, config$1.exports, util.exports) ;
	})(commonjsGlobal$1, (function (Data, EventHandler, Config, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap base-component.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const VERSION = '5.3.8';

	  /**
	   * Class definition
	   */

	  class BaseComponent extends Config {
	    constructor(element, config) {
	      super();
	      element = index_js.getElement(element);
	      if (!element) {
	        return;
	      }
	      this._element = element;
	      this._config = this._getConfig(config);
	      Data.set(this._element, this.constructor.DATA_KEY, this);
	    }

	    // Public
	    dispose() {
	      Data.remove(this._element, this.constructor.DATA_KEY);
	      EventHandler.off(this._element, this.constructor.EVENT_KEY);
	      for (const propertyName of Object.getOwnPropertyNames(this)) {
	        this[propertyName] = null;
	      }
	    }

	    // Private
	    _queueCallback(callback, element, isAnimated = true) {
	      index_js.executeAfterTransition(callback, element, isAnimated);
	    }
	    _getConfig(config) {
	      config = this._mergeConfigObj(config, this._element);
	      config = this._configAfterMerge(config);
	      this._typeCheckConfig(config);
	      return config;
	    }

	    // Static
	    static getInstance(element) {
	      return Data.get(index_js.getElement(element), this.DATA_KEY);
	    }
	    static getOrCreateInstance(element, config = {}) {
	      return this.getInstance(element) || new this(element, typeof config === 'object' ? config : null);
	    }
	    static get VERSION() {
	      return VERSION;
	    }
	    static get DATA_KEY() {
	      return `bs.${this.NAME}`;
	    }
	    static get EVENT_KEY() {
	      return `.${this.DATA_KEY}`;
	    }
	    static eventName(name) {
	      return `${name}${this.EVENT_KEY}`;
	    }
	  }

	  return BaseComponent;

	}));

	}(baseComponent));

	var componentFunctions = {exports: {}};

	var selectorEngine = {exports: {}};

	/*!
	  * Bootstrap selector-engine.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(util.exports) ;
	})(commonjsGlobal$1, (function (index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap dom/selector-engine.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */

	  const getSelector = element => {
	    let selector = element.getAttribute('data-bs-target');
	    if (!selector || selector === '#') {
	      let hrefAttribute = element.getAttribute('href');

	      // The only valid content that could double as a selector are IDs or classes,
	      // so everything starting with `#` or `.`. If a "real" URL is used as the selector,
	      // `document.querySelector` will rightfully complain it is invalid.
	      // See https://github.com/twbs/bootstrap/issues/32273
	      if (!hrefAttribute || !hrefAttribute.includes('#') && !hrefAttribute.startsWith('.')) {
	        return null;
	      }

	      // Just in case some CMS puts out a full URL with the anchor appended
	      if (hrefAttribute.includes('#') && !hrefAttribute.startsWith('#')) {
	        hrefAttribute = `#${hrefAttribute.split('#')[1]}`;
	      }
	      selector = hrefAttribute && hrefAttribute !== '#' ? hrefAttribute.trim() : null;
	    }
	    return selector ? selector.split(',').map(sel => index_js.parseSelector(sel)).join(',') : null;
	  };
	  const SelectorEngine = {
	    find(selector, element = document.documentElement) {
	      return [].concat(...Element.prototype.querySelectorAll.call(element, selector));
	    },
	    findOne(selector, element = document.documentElement) {
	      return Element.prototype.querySelector.call(element, selector);
	    },
	    children(element, selector) {
	      return [].concat(...element.children).filter(child => child.matches(selector));
	    },
	    parents(element, selector) {
	      const parents = [];
	      let ancestor = element.parentNode.closest(selector);
	      while (ancestor) {
	        parents.push(ancestor);
	        ancestor = ancestor.parentNode.closest(selector);
	      }
	      return parents;
	    },
	    prev(element, selector) {
	      let previous = element.previousElementSibling;
	      while (previous) {
	        if (previous.matches(selector)) {
	          return [previous];
	        }
	        previous = previous.previousElementSibling;
	      }
	      return [];
	    },
	    // TODO: this is now unused; remove later along with prev()
	    next(element, selector) {
	      let next = element.nextElementSibling;
	      while (next) {
	        if (next.matches(selector)) {
	          return [next];
	        }
	        next = next.nextElementSibling;
	      }
	      return [];
	    },
	    focusableChildren(element) {
	      const focusables = ['a', 'button', 'input', 'textarea', 'select', 'details', '[tabindex]', '[contenteditable="true"]'].map(selector => `${selector}:not([tabindex^="-"])`).join(',');
	      return this.find(focusables, element).filter(el => !index_js.isDisabled(el) && index_js.isVisible(el));
	    },
	    getSelectorFromElement(element) {
	      const selector = getSelector(element);
	      if (selector) {
	        return SelectorEngine.findOne(selector) ? selector : null;
	      }
	      return null;
	    },
	    getElementFromSelector(element) {
	      const selector = getSelector(element);
	      return selector ? SelectorEngine.findOne(selector) : null;
	    },
	    getMultipleElementsFromSelector(element) {
	      const selector = getSelector(element);
	      return selector ? SelectorEngine.find(selector) : [];
	    }
	  };

	  return SelectorEngine;

	}));

	}(selectorEngine));

	/*!
	  * Bootstrap component-functions.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  factory(exports, eventHandler.exports, selectorEngine.exports, util.exports) ;
	})(commonjsGlobal$1, (function (exports, EventHandler, SelectorEngine, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/component-functions.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */

	  const enableDismissTrigger = (component, method = 'hide') => {
	    const clickEvent = `click.dismiss${component.EVENT_KEY}`;
	    const name = component.NAME;
	    EventHandler.on(document, clickEvent, `[data-bs-dismiss="${name}"]`, function (event) {
	      if (['A', 'AREA'].includes(this.tagName)) {
	        event.preventDefault();
	      }
	      if (index_js.isDisabled(this)) {
	        return;
	      }
	      const target = SelectorEngine.getElementFromSelector(this) || this.closest(`.${name}`);
	      const instance = component.getOrCreateInstance(target);

	      // Method argument is left, for Alert and only, as it doesn't implement the 'hide' method
	      instance[method]();
	    });
	  };

	  exports.enableDismissTrigger = enableDismissTrigger;

	  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

	}));

	}(componentFunctions, componentFunctions.exports));

	/*!
	  * Bootstrap alert.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, componentFunctions.exports, util.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, componentFunctions_js, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap alert.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'alert';
	  const DATA_KEY = 'bs.alert';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const EVENT_CLOSE = `close${EVENT_KEY}`;
	  const EVENT_CLOSED = `closed${EVENT_KEY}`;
	  const CLASS_NAME_FADE = 'fade';
	  const CLASS_NAME_SHOW = 'show';

	  /**
	   * Class definition
	   */

	  class Alert extends BaseComponent {
	    // Getters
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    close() {
	      const closeEvent = EventHandler.trigger(this._element, EVENT_CLOSE);
	      if (closeEvent.defaultPrevented) {
	        return;
	      }
	      this._element.classList.remove(CLASS_NAME_SHOW);
	      const isAnimated = this._element.classList.contains(CLASS_NAME_FADE);
	      this._queueCallback(() => this._destroyElement(), this._element, isAnimated);
	    }

	    // Private
	    _destroyElement() {
	      this._element.remove();
	      EventHandler.trigger(this._element, EVENT_CLOSED);
	      this.dispose();
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Alert.getOrCreateInstance(this);
	        if (typeof config !== 'string') {
	          return;
	        }
	        if (data[config] === undefined || config.startsWith('_') || config === 'constructor') {
	          throw new TypeError(`No method named "${config}"`);
	        }
	        data[config](this);
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  componentFunctions_js.enableDismissTrigger(Alert, 'close');

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Alert);

	  return Alert;

	}));

	}(alert$1));

	var alert = alert$1.exports;

	var button$1 = {exports: {}};

	/*!
	  * Bootstrap button.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, util.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap button.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'button';
	  const DATA_KEY = 'bs.button';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const DATA_API_KEY = '.data-api';
	  const CLASS_NAME_ACTIVE = 'active';
	  const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="button"]';
	  const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;

	  /**
	   * Class definition
	   */

	  class Button extends BaseComponent {
	    // Getters
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    toggle() {
	      // Toggle class and sync the `aria-pressed` attribute with the return value of the `.toggle()` method
	      this._element.setAttribute('aria-pressed', this._element.classList.toggle(CLASS_NAME_ACTIVE));
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Button.getOrCreateInstance(this);
	        if (config === 'toggle') {
	          data[config]();
	        }
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, event => {
	    event.preventDefault();
	    const button = event.target.closest(SELECTOR_DATA_TOGGLE);
	    const data = Button.getOrCreateInstance(button);
	    data.toggle();
	  });

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Button);

	  return Button;

	}));

	}(button$1));

	var button = button$1.exports;

	var carousel = {exports: {}};

	var swipe = {exports: {}};

	/*!
	  * Bootstrap swipe.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(eventHandler.exports, config$1.exports, util.exports) ;
	})(commonjsGlobal$1, (function (EventHandler, Config, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/swipe.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'swipe';
	  const EVENT_KEY = '.bs.swipe';
	  const EVENT_TOUCHSTART = `touchstart${EVENT_KEY}`;
	  const EVENT_TOUCHMOVE = `touchmove${EVENT_KEY}`;
	  const EVENT_TOUCHEND = `touchend${EVENT_KEY}`;
	  const EVENT_POINTERDOWN = `pointerdown${EVENT_KEY}`;
	  const EVENT_POINTERUP = `pointerup${EVENT_KEY}`;
	  const POINTER_TYPE_TOUCH = 'touch';
	  const POINTER_TYPE_PEN = 'pen';
	  const CLASS_NAME_POINTER_EVENT = 'pointer-event';
	  const SWIPE_THRESHOLD = 40;
	  const Default = {
	    endCallback: null,
	    leftCallback: null,
	    rightCallback: null
	  };
	  const DefaultType = {
	    endCallback: '(function|null)',
	    leftCallback: '(function|null)',
	    rightCallback: '(function|null)'
	  };

	  /**
	   * Class definition
	   */

	  class Swipe extends Config {
	    constructor(element, config) {
	      super();
	      this._element = element;
	      if (!element || !Swipe.isSupported()) {
	        return;
	      }
	      this._config = this._getConfig(config);
	      this._deltaX = 0;
	      this._supportPointerEvents = Boolean(window.PointerEvent);
	      this._initEvents();
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    dispose() {
	      EventHandler.off(this._element, EVENT_KEY);
	    }

	    // Private
	    _start(event) {
	      if (!this._supportPointerEvents) {
	        this._deltaX = event.touches[0].clientX;
	        return;
	      }
	      if (this._eventIsPointerPenTouch(event)) {
	        this._deltaX = event.clientX;
	      }
	    }
	    _end(event) {
	      if (this._eventIsPointerPenTouch(event)) {
	        this._deltaX = event.clientX - this._deltaX;
	      }
	      this._handleSwipe();
	      index_js.execute(this._config.endCallback);
	    }
	    _move(event) {
	      this._deltaX = event.touches && event.touches.length > 1 ? 0 : event.touches[0].clientX - this._deltaX;
	    }
	    _handleSwipe() {
	      const absDeltaX = Math.abs(this._deltaX);
	      if (absDeltaX <= SWIPE_THRESHOLD) {
	        return;
	      }
	      const direction = absDeltaX / this._deltaX;
	      this._deltaX = 0;
	      if (!direction) {
	        return;
	      }
	      index_js.execute(direction > 0 ? this._config.rightCallback : this._config.leftCallback);
	    }
	    _initEvents() {
	      if (this._supportPointerEvents) {
	        EventHandler.on(this._element, EVENT_POINTERDOWN, event => this._start(event));
	        EventHandler.on(this._element, EVENT_POINTERUP, event => this._end(event));
	        this._element.classList.add(CLASS_NAME_POINTER_EVENT);
	      } else {
	        EventHandler.on(this._element, EVENT_TOUCHSTART, event => this._start(event));
	        EventHandler.on(this._element, EVENT_TOUCHMOVE, event => this._move(event));
	        EventHandler.on(this._element, EVENT_TOUCHEND, event => this._end(event));
	      }
	    }
	    _eventIsPointerPenTouch(event) {
	      return this._supportPointerEvents && (event.pointerType === POINTER_TYPE_PEN || event.pointerType === POINTER_TYPE_TOUCH);
	    }

	    // Static
	    static isSupported() {
	      return 'ontouchstart' in document.documentElement || navigator.maxTouchPoints > 0;
	    }
	  }

	  return Swipe;

	}));

	}(swipe));

	/*!
	  * Bootstrap carousel.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, manipulator.exports, selectorEngine.exports, util.exports, swipe.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, Manipulator, SelectorEngine, index_js, Swipe) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap carousel.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'carousel';
	  const DATA_KEY = 'bs.carousel';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const DATA_API_KEY = '.data-api';
	  const ARROW_LEFT_KEY = 'ArrowLeft';
	  const ARROW_RIGHT_KEY = 'ArrowRight';
	  const TOUCHEVENT_COMPAT_WAIT = 500; // Time for mouse compat events to fire after touch

	  const ORDER_NEXT = 'next';
	  const ORDER_PREV = 'prev';
	  const DIRECTION_LEFT = 'left';
	  const DIRECTION_RIGHT = 'right';
	  const EVENT_SLIDE = `slide${EVENT_KEY}`;
	  const EVENT_SLID = `slid${EVENT_KEY}`;
	  const EVENT_KEYDOWN = `keydown${EVENT_KEY}`;
	  const EVENT_MOUSEENTER = `mouseenter${EVENT_KEY}`;
	  const EVENT_MOUSELEAVE = `mouseleave${EVENT_KEY}`;
	  const EVENT_DRAG_START = `dragstart${EVENT_KEY}`;
	  const EVENT_LOAD_DATA_API = `load${EVENT_KEY}${DATA_API_KEY}`;
	  const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;
	  const CLASS_NAME_CAROUSEL = 'carousel';
	  const CLASS_NAME_ACTIVE = 'active';
	  const CLASS_NAME_SLIDE = 'slide';
	  const CLASS_NAME_END = 'carousel-item-end';
	  const CLASS_NAME_START = 'carousel-item-start';
	  const CLASS_NAME_NEXT = 'carousel-item-next';
	  const CLASS_NAME_PREV = 'carousel-item-prev';
	  const SELECTOR_ACTIVE = '.active';
	  const SELECTOR_ITEM = '.carousel-item';
	  const SELECTOR_ACTIVE_ITEM = SELECTOR_ACTIVE + SELECTOR_ITEM;
	  const SELECTOR_ITEM_IMG = '.carousel-item img';
	  const SELECTOR_INDICATORS = '.carousel-indicators';
	  const SELECTOR_DATA_SLIDE = '[data-bs-slide], [data-bs-slide-to]';
	  const SELECTOR_DATA_RIDE = '[data-bs-ride="carousel"]';
	  const KEY_TO_DIRECTION = {
	    [ARROW_LEFT_KEY]: DIRECTION_RIGHT,
	    [ARROW_RIGHT_KEY]: DIRECTION_LEFT
	  };
	  const Default = {
	    interval: 5000,
	    keyboard: true,
	    pause: 'hover',
	    ride: false,
	    touch: true,
	    wrap: true
	  };
	  const DefaultType = {
	    interval: '(number|boolean)',
	    // TODO:v6 remove boolean support
	    keyboard: 'boolean',
	    pause: '(string|boolean)',
	    ride: '(boolean|string)',
	    touch: 'boolean',
	    wrap: 'boolean'
	  };

	  /**
	   * Class definition
	   */

	  class Carousel extends BaseComponent {
	    constructor(element, config) {
	      super(element, config);
	      this._interval = null;
	      this._activeElement = null;
	      this._isSliding = false;
	      this.touchTimeout = null;
	      this._swipeHelper = null;
	      this._indicatorsElement = SelectorEngine.findOne(SELECTOR_INDICATORS, this._element);
	      this._addEventListeners();
	      if (this._config.ride === CLASS_NAME_CAROUSEL) {
	        this.cycle();
	      }
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    next() {
	      this._slide(ORDER_NEXT);
	    }
	    nextWhenVisible() {
	      // FIXME TODO use `document.visibilityState`
	      // Don't call next when the page isn't visible
	      // or the carousel or its parent isn't visible
	      if (!document.hidden && index_js.isVisible(this._element)) {
	        this.next();
	      }
	    }
	    prev() {
	      this._slide(ORDER_PREV);
	    }
	    pause() {
	      if (this._isSliding) {
	        index_js.triggerTransitionEnd(this._element);
	      }
	      this._clearInterval();
	    }
	    cycle() {
	      this._clearInterval();
	      this._updateInterval();
	      this._interval = setInterval(() => this.nextWhenVisible(), this._config.interval);
	    }
	    _maybeEnableCycle() {
	      if (!this._config.ride) {
	        return;
	      }
	      if (this._isSliding) {
	        EventHandler.one(this._element, EVENT_SLID, () => this.cycle());
	        return;
	      }
	      this.cycle();
	    }
	    to(index) {
	      const items = this._getItems();
	      if (index > items.length - 1 || index < 0) {
	        return;
	      }
	      if (this._isSliding) {
	        EventHandler.one(this._element, EVENT_SLID, () => this.to(index));
	        return;
	      }
	      const activeIndex = this._getItemIndex(this._getActive());
	      if (activeIndex === index) {
	        return;
	      }
	      const order = index > activeIndex ? ORDER_NEXT : ORDER_PREV;
	      this._slide(order, items[index]);
	    }
	    dispose() {
	      if (this._swipeHelper) {
	        this._swipeHelper.dispose();
	      }
	      super.dispose();
	    }

	    // Private
	    _configAfterMerge(config) {
	      config.defaultInterval = config.interval;
	      return config;
	    }
	    _addEventListeners() {
	      if (this._config.keyboard) {
	        EventHandler.on(this._element, EVENT_KEYDOWN, event => this._keydown(event));
	      }
	      if (this._config.pause === 'hover') {
	        EventHandler.on(this._element, EVENT_MOUSEENTER, () => this.pause());
	        EventHandler.on(this._element, EVENT_MOUSELEAVE, () => this._maybeEnableCycle());
	      }
	      if (this._config.touch && Swipe.isSupported()) {
	        this._addTouchEventListeners();
	      }
	    }
	    _addTouchEventListeners() {
	      for (const img of SelectorEngine.find(SELECTOR_ITEM_IMG, this._element)) {
	        EventHandler.on(img, EVENT_DRAG_START, event => event.preventDefault());
	      }
	      const endCallBack = () => {
	        if (this._config.pause !== 'hover') {
	          return;
	        }

	        // If it's a touch-enabled device, mouseenter/leave are fired as
	        // part of the mouse compatibility events on first tap - the carousel
	        // would stop cycling until user tapped out of it;
	        // here, we listen for touchend, explicitly pause the carousel
	        // (as if it's the second time we tap on it, mouseenter compat event
	        // is NOT fired) and after a timeout (to allow for mouse compatibility
	        // events to fire) we explicitly restart cycling

	        this.pause();
	        if (this.touchTimeout) {
	          clearTimeout(this.touchTimeout);
	        }
	        this.touchTimeout = setTimeout(() => this._maybeEnableCycle(), TOUCHEVENT_COMPAT_WAIT + this._config.interval);
	      };
	      const swipeConfig = {
	        leftCallback: () => this._slide(this._directionToOrder(DIRECTION_LEFT)),
	        rightCallback: () => this._slide(this._directionToOrder(DIRECTION_RIGHT)),
	        endCallback: endCallBack
	      };
	      this._swipeHelper = new Swipe(this._element, swipeConfig);
	    }
	    _keydown(event) {
	      if (/input|textarea/i.test(event.target.tagName)) {
	        return;
	      }
	      const direction = KEY_TO_DIRECTION[event.key];
	      if (direction) {
	        event.preventDefault();
	        this._slide(this._directionToOrder(direction));
	      }
	    }
	    _getItemIndex(element) {
	      return this._getItems().indexOf(element);
	    }
	    _setActiveIndicatorElement(index) {
	      if (!this._indicatorsElement) {
	        return;
	      }
	      const activeIndicator = SelectorEngine.findOne(SELECTOR_ACTIVE, this._indicatorsElement);
	      activeIndicator.classList.remove(CLASS_NAME_ACTIVE);
	      activeIndicator.removeAttribute('aria-current');
	      const newActiveIndicator = SelectorEngine.findOne(`[data-bs-slide-to="${index}"]`, this._indicatorsElement);
	      if (newActiveIndicator) {
	        newActiveIndicator.classList.add(CLASS_NAME_ACTIVE);
	        newActiveIndicator.setAttribute('aria-current', 'true');
	      }
	    }
	    _updateInterval() {
	      const element = this._activeElement || this._getActive();
	      if (!element) {
	        return;
	      }
	      const elementInterval = Number.parseInt(element.getAttribute('data-bs-interval'), 10);
	      this._config.interval = elementInterval || this._config.defaultInterval;
	    }
	    _slide(order, element = null) {
	      if (this._isSliding) {
	        return;
	      }
	      const activeElement = this._getActive();
	      const isNext = order === ORDER_NEXT;
	      const nextElement = element || index_js.getNextActiveElement(this._getItems(), activeElement, isNext, this._config.wrap);
	      if (nextElement === activeElement) {
	        return;
	      }
	      const nextElementIndex = this._getItemIndex(nextElement);
	      const triggerEvent = eventName => {
	        return EventHandler.trigger(this._element, eventName, {
	          relatedTarget: nextElement,
	          direction: this._orderToDirection(order),
	          from: this._getItemIndex(activeElement),
	          to: nextElementIndex
	        });
	      };
	      const slideEvent = triggerEvent(EVENT_SLIDE);
	      if (slideEvent.defaultPrevented) {
	        return;
	      }
	      if (!activeElement || !nextElement) {
	        // Some weirdness is happening, so we bail
	        // TODO: change tests that use empty divs to avoid this check
	        return;
	      }
	      const isCycling = Boolean(this._interval);
	      this.pause();
	      this._isSliding = true;
	      this._setActiveIndicatorElement(nextElementIndex);
	      this._activeElement = nextElement;
	      const directionalClassName = isNext ? CLASS_NAME_START : CLASS_NAME_END;
	      const orderClassName = isNext ? CLASS_NAME_NEXT : CLASS_NAME_PREV;
	      nextElement.classList.add(orderClassName);
	      index_js.reflow(nextElement);
	      activeElement.classList.add(directionalClassName);
	      nextElement.classList.add(directionalClassName);
	      const completeCallBack = () => {
	        nextElement.classList.remove(directionalClassName, orderClassName);
	        nextElement.classList.add(CLASS_NAME_ACTIVE);
	        activeElement.classList.remove(CLASS_NAME_ACTIVE, orderClassName, directionalClassName);
	        this._isSliding = false;
	        triggerEvent(EVENT_SLID);
	      };
	      this._queueCallback(completeCallBack, activeElement, this._isAnimated());
	      if (isCycling) {
	        this.cycle();
	      }
	    }
	    _isAnimated() {
	      return this._element.classList.contains(CLASS_NAME_SLIDE);
	    }
	    _getActive() {
	      return SelectorEngine.findOne(SELECTOR_ACTIVE_ITEM, this._element);
	    }
	    _getItems() {
	      return SelectorEngine.find(SELECTOR_ITEM, this._element);
	    }
	    _clearInterval() {
	      if (this._interval) {
	        clearInterval(this._interval);
	        this._interval = null;
	      }
	    }
	    _directionToOrder(direction) {
	      if (index_js.isRTL()) {
	        return direction === DIRECTION_LEFT ? ORDER_PREV : ORDER_NEXT;
	      }
	      return direction === DIRECTION_LEFT ? ORDER_NEXT : ORDER_PREV;
	    }
	    _orderToDirection(order) {
	      if (index_js.isRTL()) {
	        return order === ORDER_PREV ? DIRECTION_LEFT : DIRECTION_RIGHT;
	      }
	      return order === ORDER_PREV ? DIRECTION_RIGHT : DIRECTION_LEFT;
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Carousel.getOrCreateInstance(this, config);
	        if (typeof config === 'number') {
	          data.to(config);
	          return;
	        }
	        if (typeof config === 'string') {
	          if (data[config] === undefined || config.startsWith('_') || config === 'constructor') {
	            throw new TypeError(`No method named "${config}"`);
	          }
	          data[config]();
	        }
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_SLIDE, function (event) {
	    const target = SelectorEngine.getElementFromSelector(this);
	    if (!target || !target.classList.contains(CLASS_NAME_CAROUSEL)) {
	      return;
	    }
	    event.preventDefault();
	    const carousel = Carousel.getOrCreateInstance(target);
	    const slideIndex = this.getAttribute('data-bs-slide-to');
	    if (slideIndex) {
	      carousel.to(slideIndex);
	      carousel._maybeEnableCycle();
	      return;
	    }
	    if (Manipulator.getDataAttribute(this, 'slide') === 'next') {
	      carousel.next();
	      carousel._maybeEnableCycle();
	      return;
	    }
	    carousel.prev();
	    carousel._maybeEnableCycle();
	  });
	  EventHandler.on(window, EVENT_LOAD_DATA_API, () => {
	    const carousels = SelectorEngine.find(SELECTOR_DATA_RIDE);
	    for (const carousel of carousels) {
	      Carousel.getOrCreateInstance(carousel);
	    }
	  });

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Carousel);

	  return Carousel;

	}));

	}(carousel));

	var carousel_1 = carousel.exports;

	var collapse$1 = {exports: {}};

	/*!
	  * Bootstrap collapse.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, selectorEngine.exports, util.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, SelectorEngine, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap collapse.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'collapse';
	  const DATA_KEY = 'bs.collapse';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const DATA_API_KEY = '.data-api';
	  const EVENT_SHOW = `show${EVENT_KEY}`;
	  const EVENT_SHOWN = `shown${EVENT_KEY}`;
	  const EVENT_HIDE = `hide${EVENT_KEY}`;
	  const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
	  const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;
	  const CLASS_NAME_SHOW = 'show';
	  const CLASS_NAME_COLLAPSE = 'collapse';
	  const CLASS_NAME_COLLAPSING = 'collapsing';
	  const CLASS_NAME_COLLAPSED = 'collapsed';
	  const CLASS_NAME_DEEPER_CHILDREN = `:scope .${CLASS_NAME_COLLAPSE} .${CLASS_NAME_COLLAPSE}`;
	  const CLASS_NAME_HORIZONTAL = 'collapse-horizontal';
	  const WIDTH = 'width';
	  const HEIGHT = 'height';
	  const SELECTOR_ACTIVES = '.collapse.show, .collapse.collapsing';
	  const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="collapse"]';
	  const Default = {
	    parent: null,
	    toggle: true
	  };
	  const DefaultType = {
	    parent: '(null|element)',
	    toggle: 'boolean'
	  };

	  /**
	   * Class definition
	   */

	  class Collapse extends BaseComponent {
	    constructor(element, config) {
	      super(element, config);
	      this._isTransitioning = false;
	      this._triggerArray = [];
	      const toggleList = SelectorEngine.find(SELECTOR_DATA_TOGGLE);
	      for (const elem of toggleList) {
	        const selector = SelectorEngine.getSelectorFromElement(elem);
	        const filterElement = SelectorEngine.find(selector).filter(foundElement => foundElement === this._element);
	        if (selector !== null && filterElement.length) {
	          this._triggerArray.push(elem);
	        }
	      }
	      this._initializeChildren();
	      if (!this._config.parent) {
	        this._addAriaAndCollapsedClass(this._triggerArray, this._isShown());
	      }
	      if (this._config.toggle) {
	        this.toggle();
	      }
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    toggle() {
	      if (this._isShown()) {
	        this.hide();
	      } else {
	        this.show();
	      }
	    }
	    show() {
	      if (this._isTransitioning || this._isShown()) {
	        return;
	      }
	      let activeChildren = [];

	      // find active children
	      if (this._config.parent) {
	        activeChildren = this._getFirstLevelChildren(SELECTOR_ACTIVES).filter(element => element !== this._element).map(element => Collapse.getOrCreateInstance(element, {
	          toggle: false
	        }));
	      }
	      if (activeChildren.length && activeChildren[0]._isTransitioning) {
	        return;
	      }
	      const startEvent = EventHandler.trigger(this._element, EVENT_SHOW);
	      if (startEvent.defaultPrevented) {
	        return;
	      }
	      for (const activeInstance of activeChildren) {
	        activeInstance.hide();
	      }
	      const dimension = this._getDimension();
	      this._element.classList.remove(CLASS_NAME_COLLAPSE);
	      this._element.classList.add(CLASS_NAME_COLLAPSING);
	      this._element.style[dimension] = 0;
	      this._addAriaAndCollapsedClass(this._triggerArray, true);
	      this._isTransitioning = true;
	      const complete = () => {
	        this._isTransitioning = false;
	        this._element.classList.remove(CLASS_NAME_COLLAPSING);
	        this._element.classList.add(CLASS_NAME_COLLAPSE, CLASS_NAME_SHOW);
	        this._element.style[dimension] = '';
	        EventHandler.trigger(this._element, EVENT_SHOWN);
	      };
	      const capitalizedDimension = dimension[0].toUpperCase() + dimension.slice(1);
	      const scrollSize = `scroll${capitalizedDimension}`;
	      this._queueCallback(complete, this._element, true);
	      this._element.style[dimension] = `${this._element[scrollSize]}px`;
	    }
	    hide() {
	      if (this._isTransitioning || !this._isShown()) {
	        return;
	      }
	      const startEvent = EventHandler.trigger(this._element, EVENT_HIDE);
	      if (startEvent.defaultPrevented) {
	        return;
	      }
	      const dimension = this._getDimension();
	      this._element.style[dimension] = `${this._element.getBoundingClientRect()[dimension]}px`;
	      index_js.reflow(this._element);
	      this._element.classList.add(CLASS_NAME_COLLAPSING);
	      this._element.classList.remove(CLASS_NAME_COLLAPSE, CLASS_NAME_SHOW);
	      for (const trigger of this._triggerArray) {
	        const element = SelectorEngine.getElementFromSelector(trigger);
	        if (element && !this._isShown(element)) {
	          this._addAriaAndCollapsedClass([trigger], false);
	        }
	      }
	      this._isTransitioning = true;
	      const complete = () => {
	        this._isTransitioning = false;
	        this._element.classList.remove(CLASS_NAME_COLLAPSING);
	        this._element.classList.add(CLASS_NAME_COLLAPSE);
	        EventHandler.trigger(this._element, EVENT_HIDDEN);
	      };
	      this._element.style[dimension] = '';
	      this._queueCallback(complete, this._element, true);
	    }

	    // Private
	    _isShown(element = this._element) {
	      return element.classList.contains(CLASS_NAME_SHOW);
	    }
	    _configAfterMerge(config) {
	      config.toggle = Boolean(config.toggle); // Coerce string values
	      config.parent = index_js.getElement(config.parent);
	      return config;
	    }
	    _getDimension() {
	      return this._element.classList.contains(CLASS_NAME_HORIZONTAL) ? WIDTH : HEIGHT;
	    }
	    _initializeChildren() {
	      if (!this._config.parent) {
	        return;
	      }
	      const children = this._getFirstLevelChildren(SELECTOR_DATA_TOGGLE);
	      for (const element of children) {
	        const selected = SelectorEngine.getElementFromSelector(element);
	        if (selected) {
	          this._addAriaAndCollapsedClass([element], this._isShown(selected));
	        }
	      }
	    }
	    _getFirstLevelChildren(selector) {
	      const children = SelectorEngine.find(CLASS_NAME_DEEPER_CHILDREN, this._config.parent);
	      // remove children if greater depth
	      return SelectorEngine.find(selector, this._config.parent).filter(element => !children.includes(element));
	    }
	    _addAriaAndCollapsedClass(triggerArray, isOpen) {
	      if (!triggerArray.length) {
	        return;
	      }
	      for (const element of triggerArray) {
	        element.classList.toggle(CLASS_NAME_COLLAPSED, !isOpen);
	        element.setAttribute('aria-expanded', isOpen);
	      }
	    }

	    // Static
	    static jQueryInterface(config) {
	      const _config = {};
	      if (typeof config === 'string' && /show|hide/.test(config)) {
	        _config.toggle = false;
	      }
	      return this.each(function () {
	        const data = Collapse.getOrCreateInstance(this, _config);
	        if (typeof config === 'string') {
	          if (typeof data[config] === 'undefined') {
	            throw new TypeError(`No method named "${config}"`);
	          }
	          data[config]();
	        }
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function (event) {
	    // preventDefault only for <a> elements (which change the URL) not inside the collapsible element
	    if (event.target.tagName === 'A' || event.delegateTarget && event.delegateTarget.tagName === 'A') {
	      event.preventDefault();
	    }
	    for (const element of SelectorEngine.getMultipleElementsFromSelector(this)) {
	      Collapse.getOrCreateInstance(element, {
	        toggle: false
	      }).toggle();
	    }
	  });

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Collapse);

	  return Collapse;

	}));

	}(collapse$1));

	var collapse = collapse$1.exports;

	var dropdown$1 = {exports: {}};

	var top = 'top';
	var bottom = 'bottom';
	var right = 'right';
	var left = 'left';
	var auto = 'auto';
	var basePlacements = [top, bottom, right, left];
	var start = 'start';
	var end = 'end';
	var clippingParents = 'clippingParents';
	var viewport = 'viewport';
	var popper = 'popper';
	var reference = 'reference';
	var variationPlacements = /*#__PURE__*/basePlacements.reduce(function (acc, placement) {
	  return acc.concat([placement + "-" + start, placement + "-" + end]);
	}, []);
	var placements = /*#__PURE__*/[].concat(basePlacements, [auto]).reduce(function (acc, placement) {
	  return acc.concat([placement, placement + "-" + start, placement + "-" + end]);
	}, []); // modifiers that need to read the DOM

	var beforeRead = 'beforeRead';
	var read = 'read';
	var afterRead = 'afterRead'; // pure-logic modifiers

	var beforeMain = 'beforeMain';
	var main = 'main';
	var afterMain = 'afterMain'; // modifier with the purpose to write to the DOM (or write into a framework state)

	var beforeWrite = 'beforeWrite';
	var write = 'write';
	var afterWrite = 'afterWrite';
	var modifierPhases = [beforeRead, read, afterRead, beforeMain, main, afterMain, beforeWrite, write, afterWrite];

	function getNodeName(element) {
	  return element ? (element.nodeName || '').toLowerCase() : null;
	}

	function getWindow(node) {
	  if (node == null) {
	    return window;
	  }

	  if (node.toString() !== '[object Window]') {
	    var ownerDocument = node.ownerDocument;
	    return ownerDocument ? ownerDocument.defaultView || window : window;
	  }

	  return node;
	}

	function isElement(node) {
	  var OwnElement = getWindow(node).Element;
	  return node instanceof OwnElement || node instanceof Element;
	}

	function isHTMLElement(node) {
	  var OwnElement = getWindow(node).HTMLElement;
	  return node instanceof OwnElement || node instanceof HTMLElement;
	}

	function isShadowRoot(node) {
	  // IE 11 has no ShadowRoot
	  if (typeof ShadowRoot === 'undefined') {
	    return false;
	  }

	  var OwnElement = getWindow(node).ShadowRoot;
	  return node instanceof OwnElement || node instanceof ShadowRoot;
	}

	// and applies them to the HTMLElements such as popper and arrow

	function applyStyles(_ref) {
	  var state = _ref.state;
	  Object.keys(state.elements).forEach(function (name) {
	    var style = state.styles[name] || {};
	    var attributes = state.attributes[name] || {};
	    var element = state.elements[name]; // arrow is optional + virtual elements

	    if (!isHTMLElement(element) || !getNodeName(element)) {
	      return;
	    } // Flow doesn't support to extend this property, but it's the most
	    // effective way to apply styles to an HTMLElement
	    // $FlowFixMe[cannot-write]


	    Object.assign(element.style, style);
	    Object.keys(attributes).forEach(function (name) {
	      var value = attributes[name];

	      if (value === false) {
	        element.removeAttribute(name);
	      } else {
	        element.setAttribute(name, value === true ? '' : value);
	      }
	    });
	  });
	}

	function effect$2(_ref2) {
	  var state = _ref2.state;
	  var initialStyles = {
	    popper: {
	      position: state.options.strategy,
	      left: '0',
	      top: '0',
	      margin: '0'
	    },
	    arrow: {
	      position: 'absolute'
	    },
	    reference: {}
	  };
	  Object.assign(state.elements.popper.style, initialStyles.popper);
	  state.styles = initialStyles;

	  if (state.elements.arrow) {
	    Object.assign(state.elements.arrow.style, initialStyles.arrow);
	  }

	  return function () {
	    Object.keys(state.elements).forEach(function (name) {
	      var element = state.elements[name];
	      var attributes = state.attributes[name] || {};
	      var styleProperties = Object.keys(state.styles.hasOwnProperty(name) ? state.styles[name] : initialStyles[name]); // Set all values to an empty string to unset them

	      var style = styleProperties.reduce(function (style, property) {
	        style[property] = '';
	        return style;
	      }, {}); // arrow is optional + virtual elements

	      if (!isHTMLElement(element) || !getNodeName(element)) {
	        return;
	      }

	      Object.assign(element.style, style);
	      Object.keys(attributes).forEach(function (attribute) {
	        element.removeAttribute(attribute);
	      });
	    });
	  };
	} // eslint-disable-next-line import/no-unused-modules


	var applyStyles$1 = {
	  name: 'applyStyles',
	  enabled: true,
	  phase: 'write',
	  fn: applyStyles,
	  effect: effect$2,
	  requires: ['computeStyles']
	};

	function getBasePlacement(placement) {
	  return placement.split('-')[0];
	}

	var max = Math.max;
	var min = Math.min;
	var round = Math.round;

	function getUAString() {
	  var uaData = navigator.userAgentData;

	  if (uaData != null && uaData.brands && Array.isArray(uaData.brands)) {
	    return uaData.brands.map(function (item) {
	      return item.brand + "/" + item.version;
	    }).join(' ');
	  }

	  return navigator.userAgent;
	}

	function isLayoutViewport() {
	  return !/^((?!chrome|android).)*safari/i.test(getUAString());
	}

	function getBoundingClientRect(element, includeScale, isFixedStrategy) {
	  if (includeScale === void 0) {
	    includeScale = false;
	  }

	  if (isFixedStrategy === void 0) {
	    isFixedStrategy = false;
	  }

	  var clientRect = element.getBoundingClientRect();
	  var scaleX = 1;
	  var scaleY = 1;

	  if (includeScale && isHTMLElement(element)) {
	    scaleX = element.offsetWidth > 0 ? round(clientRect.width) / element.offsetWidth || 1 : 1;
	    scaleY = element.offsetHeight > 0 ? round(clientRect.height) / element.offsetHeight || 1 : 1;
	  }

	  var _ref = isElement(element) ? getWindow(element) : window,
	      visualViewport = _ref.visualViewport;

	  var addVisualOffsets = !isLayoutViewport() && isFixedStrategy;
	  var x = (clientRect.left + (addVisualOffsets && visualViewport ? visualViewport.offsetLeft : 0)) / scaleX;
	  var y = (clientRect.top + (addVisualOffsets && visualViewport ? visualViewport.offsetTop : 0)) / scaleY;
	  var width = clientRect.width / scaleX;
	  var height = clientRect.height / scaleY;
	  return {
	    width: width,
	    height: height,
	    top: y,
	    right: x + width,
	    bottom: y + height,
	    left: x,
	    x: x,
	    y: y
	  };
	}

	// means it doesn't take into account transforms.

	function getLayoutRect(element) {
	  var clientRect = getBoundingClientRect(element); // Use the clientRect sizes if it's not been transformed.
	  // Fixes https://github.com/popperjs/popper-core/issues/1223

	  var width = element.offsetWidth;
	  var height = element.offsetHeight;

	  if (Math.abs(clientRect.width - width) <= 1) {
	    width = clientRect.width;
	  }

	  if (Math.abs(clientRect.height - height) <= 1) {
	    height = clientRect.height;
	  }

	  return {
	    x: element.offsetLeft,
	    y: element.offsetTop,
	    width: width,
	    height: height
	  };
	}

	function contains(parent, child) {
	  var rootNode = child.getRootNode && child.getRootNode(); // First, attempt with faster native method

	  if (parent.contains(child)) {
	    return true;
	  } // then fallback to custom implementation with Shadow DOM support
	  else if (rootNode && isShadowRoot(rootNode)) {
	      var next = child;

	      do {
	        if (next && parent.isSameNode(next)) {
	          return true;
	        } // $FlowFixMe[prop-missing]: need a better way to handle this...


	        next = next.parentNode || next.host;
	      } while (next);
	    } // Give up, the result is false


	  return false;
	}

	function getComputedStyle$1(element) {
	  return getWindow(element).getComputedStyle(element);
	}

	function isTableElement(element) {
	  return ['table', 'td', 'th'].indexOf(getNodeName(element)) >= 0;
	}

	function getDocumentElement(element) {
	  // $FlowFixMe[incompatible-return]: assume body is always available
	  return ((isElement(element) ? element.ownerDocument : // $FlowFixMe[prop-missing]
	  element.document) || window.document).documentElement;
	}

	function getParentNode(element) {
	  if (getNodeName(element) === 'html') {
	    return element;
	  }

	  return (// this is a quicker (but less type safe) way to save quite some bytes from the bundle
	    // $FlowFixMe[incompatible-return]
	    // $FlowFixMe[prop-missing]
	    element.assignedSlot || // step into the shadow DOM of the parent of a slotted node
	    element.parentNode || ( // DOM Element detected
	    isShadowRoot(element) ? element.host : null) || // ShadowRoot detected
	    // $FlowFixMe[incompatible-call]: HTMLElement is a Node
	    getDocumentElement(element) // fallback

	  );
	}

	function getTrueOffsetParent(element) {
	  if (!isHTMLElement(element) || // https://github.com/popperjs/popper-core/issues/837
	  getComputedStyle$1(element).position === 'fixed') {
	    return null;
	  }

	  return element.offsetParent;
	} // `.offsetParent` reports `null` for fixed elements, while absolute elements
	// return the containing block


	function getContainingBlock(element) {
	  var isFirefox = /firefox/i.test(getUAString());
	  var isIE = /Trident/i.test(getUAString());

	  if (isIE && isHTMLElement(element)) {
	    // In IE 9, 10 and 11 fixed elements containing block is always established by the viewport
	    var elementCss = getComputedStyle$1(element);

	    if (elementCss.position === 'fixed') {
	      return null;
	    }
	  }

	  var currentNode = getParentNode(element);

	  if (isShadowRoot(currentNode)) {
	    currentNode = currentNode.host;
	  }

	  while (isHTMLElement(currentNode) && ['html', 'body'].indexOf(getNodeName(currentNode)) < 0) {
	    var css = getComputedStyle$1(currentNode); // This is non-exhaustive but covers the most common CSS properties that
	    // create a containing block.
	    // https://developer.mozilla.org/en-US/docs/Web/CSS/Containing_block#identifying_the_containing_block

	    if (css.transform !== 'none' || css.perspective !== 'none' || css.contain === 'paint' || ['transform', 'perspective'].indexOf(css.willChange) !== -1 || isFirefox && css.willChange === 'filter' || isFirefox && css.filter && css.filter !== 'none') {
	      return currentNode;
	    } else {
	      currentNode = currentNode.parentNode;
	    }
	  }

	  return null;
	} // Gets the closest ancestor positioned element. Handles some edge cases,
	// such as table ancestors and cross browser bugs.


	function getOffsetParent(element) {
	  var window = getWindow(element);
	  var offsetParent = getTrueOffsetParent(element);

	  while (offsetParent && isTableElement(offsetParent) && getComputedStyle$1(offsetParent).position === 'static') {
	    offsetParent = getTrueOffsetParent(offsetParent);
	  }

	  if (offsetParent && (getNodeName(offsetParent) === 'html' || getNodeName(offsetParent) === 'body' && getComputedStyle$1(offsetParent).position === 'static')) {
	    return window;
	  }

	  return offsetParent || getContainingBlock(element) || window;
	}

	function getMainAxisFromPlacement(placement) {
	  return ['top', 'bottom'].indexOf(placement) >= 0 ? 'x' : 'y';
	}

	function within(min$1, value, max$1) {
	  return max(min$1, min(value, max$1));
	}
	function withinMaxClamp(min, value, max) {
	  var v = within(min, value, max);
	  return v > max ? max : v;
	}

	function getFreshSideObject() {
	  return {
	    top: 0,
	    right: 0,
	    bottom: 0,
	    left: 0
	  };
	}

	function mergePaddingObject(paddingObject) {
	  return Object.assign({}, getFreshSideObject(), paddingObject);
	}

	function expandToHashMap(value, keys) {
	  return keys.reduce(function (hashMap, key) {
	    hashMap[key] = value;
	    return hashMap;
	  }, {});
	}

	var toPaddingObject = function toPaddingObject(padding, state) {
	  padding = typeof padding === 'function' ? padding(Object.assign({}, state.rects, {
	    placement: state.placement
	  })) : padding;
	  return mergePaddingObject(typeof padding !== 'number' ? padding : expandToHashMap(padding, basePlacements));
	};

	function arrow(_ref) {
	  var _state$modifiersData$;

	  var state = _ref.state,
	      name = _ref.name,
	      options = _ref.options;
	  var arrowElement = state.elements.arrow;
	  var popperOffsets = state.modifiersData.popperOffsets;
	  var basePlacement = getBasePlacement(state.placement);
	  var axis = getMainAxisFromPlacement(basePlacement);
	  var isVertical = [left, right].indexOf(basePlacement) >= 0;
	  var len = isVertical ? 'height' : 'width';

	  if (!arrowElement || !popperOffsets) {
	    return;
	  }

	  var paddingObject = toPaddingObject(options.padding, state);
	  var arrowRect = getLayoutRect(arrowElement);
	  var minProp = axis === 'y' ? top : left;
	  var maxProp = axis === 'y' ? bottom : right;
	  var endDiff = state.rects.reference[len] + state.rects.reference[axis] - popperOffsets[axis] - state.rects.popper[len];
	  var startDiff = popperOffsets[axis] - state.rects.reference[axis];
	  var arrowOffsetParent = getOffsetParent(arrowElement);
	  var clientSize = arrowOffsetParent ? axis === 'y' ? arrowOffsetParent.clientHeight || 0 : arrowOffsetParent.clientWidth || 0 : 0;
	  var centerToReference = endDiff / 2 - startDiff / 2; // Make sure the arrow doesn't overflow the popper if the center point is
	  // outside of the popper bounds

	  var min = paddingObject[minProp];
	  var max = clientSize - arrowRect[len] - paddingObject[maxProp];
	  var center = clientSize / 2 - arrowRect[len] / 2 + centerToReference;
	  var offset = within(min, center, max); // Prevents breaking syntax highlighting...

	  var axisProp = axis;
	  state.modifiersData[name] = (_state$modifiersData$ = {}, _state$modifiersData$[axisProp] = offset, _state$modifiersData$.centerOffset = offset - center, _state$modifiersData$);
	}

	function effect$1(_ref2) {
	  var state = _ref2.state,
	      options = _ref2.options;
	  var _options$element = options.element,
	      arrowElement = _options$element === void 0 ? '[data-popper-arrow]' : _options$element;

	  if (arrowElement == null) {
	    return;
	  } // CSS selector


	  if (typeof arrowElement === 'string') {
	    arrowElement = state.elements.popper.querySelector(arrowElement);

	    if (!arrowElement) {
	      return;
	    }
	  }

	  if (!contains(state.elements.popper, arrowElement)) {
	    return;
	  }

	  state.elements.arrow = arrowElement;
	} // eslint-disable-next-line import/no-unused-modules


	var arrow$1 = {
	  name: 'arrow',
	  enabled: true,
	  phase: 'main',
	  fn: arrow,
	  effect: effect$1,
	  requires: ['popperOffsets'],
	  requiresIfExists: ['preventOverflow']
	};

	function getVariation(placement) {
	  return placement.split('-')[1];
	}

	var unsetSides = {
	  top: 'auto',
	  right: 'auto',
	  bottom: 'auto',
	  left: 'auto'
	}; // Round the offsets to the nearest suitable subpixel based on the DPR.
	// Zooming can change the DPR, but it seems to report a value that will
	// cleanly divide the values into the appropriate subpixels.

	function roundOffsetsByDPR(_ref, win) {
	  var x = _ref.x,
	      y = _ref.y;
	  var dpr = win.devicePixelRatio || 1;
	  return {
	    x: round(x * dpr) / dpr || 0,
	    y: round(y * dpr) / dpr || 0
	  };
	}

	function mapToStyles(_ref2) {
	  var _Object$assign2;

	  var popper = _ref2.popper,
	      popperRect = _ref2.popperRect,
	      placement = _ref2.placement,
	      variation = _ref2.variation,
	      offsets = _ref2.offsets,
	      position = _ref2.position,
	      gpuAcceleration = _ref2.gpuAcceleration,
	      adaptive = _ref2.adaptive,
	      roundOffsets = _ref2.roundOffsets,
	      isFixed = _ref2.isFixed;
	  var _offsets$x = offsets.x,
	      x = _offsets$x === void 0 ? 0 : _offsets$x,
	      _offsets$y = offsets.y,
	      y = _offsets$y === void 0 ? 0 : _offsets$y;

	  var _ref3 = typeof roundOffsets === 'function' ? roundOffsets({
	    x: x,
	    y: y
	  }) : {
	    x: x,
	    y: y
	  };

	  x = _ref3.x;
	  y = _ref3.y;
	  var hasX = offsets.hasOwnProperty('x');
	  var hasY = offsets.hasOwnProperty('y');
	  var sideX = left;
	  var sideY = top;
	  var win = window;

	  if (adaptive) {
	    var offsetParent = getOffsetParent(popper);
	    var heightProp = 'clientHeight';
	    var widthProp = 'clientWidth';

	    if (offsetParent === getWindow(popper)) {
	      offsetParent = getDocumentElement(popper);

	      if (getComputedStyle$1(offsetParent).position !== 'static' && position === 'absolute') {
	        heightProp = 'scrollHeight';
	        widthProp = 'scrollWidth';
	      }
	    } // $FlowFixMe[incompatible-cast]: force type refinement, we compare offsetParent with window above, but Flow doesn't detect it


	    offsetParent = offsetParent;

	    if (placement === top || (placement === left || placement === right) && variation === end) {
	      sideY = bottom;
	      var offsetY = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.height : // $FlowFixMe[prop-missing]
	      offsetParent[heightProp];
	      y -= offsetY - popperRect.height;
	      y *= gpuAcceleration ? 1 : -1;
	    }

	    if (placement === left || (placement === top || placement === bottom) && variation === end) {
	      sideX = right;
	      var offsetX = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.width : // $FlowFixMe[prop-missing]
	      offsetParent[widthProp];
	      x -= offsetX - popperRect.width;
	      x *= gpuAcceleration ? 1 : -1;
	    }
	  }

	  var commonStyles = Object.assign({
	    position: position
	  }, adaptive && unsetSides);

	  var _ref4 = roundOffsets === true ? roundOffsetsByDPR({
	    x: x,
	    y: y
	  }, getWindow(popper)) : {
	    x: x,
	    y: y
	  };

	  x = _ref4.x;
	  y = _ref4.y;

	  if (gpuAcceleration) {
	    var _Object$assign;

	    return Object.assign({}, commonStyles, (_Object$assign = {}, _Object$assign[sideY] = hasY ? '0' : '', _Object$assign[sideX] = hasX ? '0' : '', _Object$assign.transform = (win.devicePixelRatio || 1) <= 1 ? "translate(" + x + "px, " + y + "px)" : "translate3d(" + x + "px, " + y + "px, 0)", _Object$assign));
	  }

	  return Object.assign({}, commonStyles, (_Object$assign2 = {}, _Object$assign2[sideY] = hasY ? y + "px" : '', _Object$assign2[sideX] = hasX ? x + "px" : '', _Object$assign2.transform = '', _Object$assign2));
	}

	function computeStyles(_ref5) {
	  var state = _ref5.state,
	      options = _ref5.options;
	  var _options$gpuAccelerat = options.gpuAcceleration,
	      gpuAcceleration = _options$gpuAccelerat === void 0 ? true : _options$gpuAccelerat,
	      _options$adaptive = options.adaptive,
	      adaptive = _options$adaptive === void 0 ? true : _options$adaptive,
	      _options$roundOffsets = options.roundOffsets,
	      roundOffsets = _options$roundOffsets === void 0 ? true : _options$roundOffsets;
	  var commonStyles = {
	    placement: getBasePlacement(state.placement),
	    variation: getVariation(state.placement),
	    popper: state.elements.popper,
	    popperRect: state.rects.popper,
	    gpuAcceleration: gpuAcceleration,
	    isFixed: state.options.strategy === 'fixed'
	  };

	  if (state.modifiersData.popperOffsets != null) {
	    state.styles.popper = Object.assign({}, state.styles.popper, mapToStyles(Object.assign({}, commonStyles, {
	      offsets: state.modifiersData.popperOffsets,
	      position: state.options.strategy,
	      adaptive: adaptive,
	      roundOffsets: roundOffsets
	    })));
	  }

	  if (state.modifiersData.arrow != null) {
	    state.styles.arrow = Object.assign({}, state.styles.arrow, mapToStyles(Object.assign({}, commonStyles, {
	      offsets: state.modifiersData.arrow,
	      position: 'absolute',
	      adaptive: false,
	      roundOffsets: roundOffsets
	    })));
	  }

	  state.attributes.popper = Object.assign({}, state.attributes.popper, {
	    'data-popper-placement': state.placement
	  });
	} // eslint-disable-next-line import/no-unused-modules


	var computeStyles$1 = {
	  name: 'computeStyles',
	  enabled: true,
	  phase: 'beforeWrite',
	  fn: computeStyles,
	  data: {}
	};

	var passive = {
	  passive: true
	};

	function effect(_ref) {
	  var state = _ref.state,
	      instance = _ref.instance,
	      options = _ref.options;
	  var _options$scroll = options.scroll,
	      scroll = _options$scroll === void 0 ? true : _options$scroll,
	      _options$resize = options.resize,
	      resize = _options$resize === void 0 ? true : _options$resize;
	  var window = getWindow(state.elements.popper);
	  var scrollParents = [].concat(state.scrollParents.reference, state.scrollParents.popper);

	  if (scroll) {
	    scrollParents.forEach(function (scrollParent) {
	      scrollParent.addEventListener('scroll', instance.update, passive);
	    });
	  }

	  if (resize) {
	    window.addEventListener('resize', instance.update, passive);
	  }

	  return function () {
	    if (scroll) {
	      scrollParents.forEach(function (scrollParent) {
	        scrollParent.removeEventListener('scroll', instance.update, passive);
	      });
	    }

	    if (resize) {
	      window.removeEventListener('resize', instance.update, passive);
	    }
	  };
	} // eslint-disable-next-line import/no-unused-modules


	var eventListeners = {
	  name: 'eventListeners',
	  enabled: true,
	  phase: 'write',
	  fn: function fn() {},
	  effect: effect,
	  data: {}
	};

	var hash$1 = {
	  left: 'right',
	  right: 'left',
	  bottom: 'top',
	  top: 'bottom'
	};
	function getOppositePlacement(placement) {
	  return placement.replace(/left|right|bottom|top/g, function (matched) {
	    return hash$1[matched];
	  });
	}

	var hash = {
	  start: 'end',
	  end: 'start'
	};
	function getOppositeVariationPlacement(placement) {
	  return placement.replace(/start|end/g, function (matched) {
	    return hash[matched];
	  });
	}

	function getWindowScroll(node) {
	  var win = getWindow(node);
	  var scrollLeft = win.pageXOffset;
	  var scrollTop = win.pageYOffset;
	  return {
	    scrollLeft: scrollLeft,
	    scrollTop: scrollTop
	  };
	}

	function getWindowScrollBarX(element) {
	  // If <html> has a CSS width greater than the viewport, then this will be
	  // incorrect for RTL.
	  // Popper 1 is broken in this case and never had a bug report so let's assume
	  // it's not an issue. I don't think anyone ever specifies width on <html>
	  // anyway.
	  // Browsers where the left scrollbar doesn't cause an issue report `0` for
	  // this (e.g. Edge 2019, IE11, Safari)
	  return getBoundingClientRect(getDocumentElement(element)).left + getWindowScroll(element).scrollLeft;
	}

	function getViewportRect(element, strategy) {
	  var win = getWindow(element);
	  var html = getDocumentElement(element);
	  var visualViewport = win.visualViewport;
	  var width = html.clientWidth;
	  var height = html.clientHeight;
	  var x = 0;
	  var y = 0;

	  if (visualViewport) {
	    width = visualViewport.width;
	    height = visualViewport.height;
	    var layoutViewport = isLayoutViewport();

	    if (layoutViewport || !layoutViewport && strategy === 'fixed') {
	      x = visualViewport.offsetLeft;
	      y = visualViewport.offsetTop;
	    }
	  }

	  return {
	    width: width,
	    height: height,
	    x: x + getWindowScrollBarX(element),
	    y: y
	  };
	}

	// of the `<html>` and `<body>` rect bounds if horizontally scrollable

	function getDocumentRect(element) {
	  var _element$ownerDocumen;

	  var html = getDocumentElement(element);
	  var winScroll = getWindowScroll(element);
	  var body = (_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body;
	  var width = max(html.scrollWidth, html.clientWidth, body ? body.scrollWidth : 0, body ? body.clientWidth : 0);
	  var height = max(html.scrollHeight, html.clientHeight, body ? body.scrollHeight : 0, body ? body.clientHeight : 0);
	  var x = -winScroll.scrollLeft + getWindowScrollBarX(element);
	  var y = -winScroll.scrollTop;

	  if (getComputedStyle$1(body || html).direction === 'rtl') {
	    x += max(html.clientWidth, body ? body.clientWidth : 0) - width;
	  }

	  return {
	    width: width,
	    height: height,
	    x: x,
	    y: y
	  };
	}

	function isScrollParent(element) {
	  // Firefox wants us to check `-x` and `-y` variations as well
	  var _getComputedStyle = getComputedStyle$1(element),
	      overflow = _getComputedStyle.overflow,
	      overflowX = _getComputedStyle.overflowX,
	      overflowY = _getComputedStyle.overflowY;

	  return /auto|scroll|overlay|hidden/.test(overflow + overflowY + overflowX);
	}

	function getScrollParent(node) {
	  if (['html', 'body', '#document'].indexOf(getNodeName(node)) >= 0) {
	    // $FlowFixMe[incompatible-return]: assume body is always available
	    return node.ownerDocument.body;
	  }

	  if (isHTMLElement(node) && isScrollParent(node)) {
	    return node;
	  }

	  return getScrollParent(getParentNode(node));
	}

	/*
	given a DOM element, return the list of all scroll parents, up the list of ancesors
	until we get to the top window object. This list is what we attach scroll listeners
	to, because if any of these parent elements scroll, we'll need to re-calculate the
	reference element's position.
	*/

	function listScrollParents(element, list) {
	  var _element$ownerDocumen;

	  if (list === void 0) {
	    list = [];
	  }

	  var scrollParent = getScrollParent(element);
	  var isBody = scrollParent === ((_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body);
	  var win = getWindow(scrollParent);
	  var target = isBody ? [win].concat(win.visualViewport || [], isScrollParent(scrollParent) ? scrollParent : []) : scrollParent;
	  var updatedList = list.concat(target);
	  return isBody ? updatedList : // $FlowFixMe[incompatible-call]: isBody tells us target will be an HTMLElement here
	  updatedList.concat(listScrollParents(getParentNode(target)));
	}

	function rectToClientRect(rect) {
	  return Object.assign({}, rect, {
	    left: rect.x,
	    top: rect.y,
	    right: rect.x + rect.width,
	    bottom: rect.y + rect.height
	  });
	}

	function getInnerBoundingClientRect(element, strategy) {
	  var rect = getBoundingClientRect(element, false, strategy === 'fixed');
	  rect.top = rect.top + element.clientTop;
	  rect.left = rect.left + element.clientLeft;
	  rect.bottom = rect.top + element.clientHeight;
	  rect.right = rect.left + element.clientWidth;
	  rect.width = element.clientWidth;
	  rect.height = element.clientHeight;
	  rect.x = rect.left;
	  rect.y = rect.top;
	  return rect;
	}

	function getClientRectFromMixedType(element, clippingParent, strategy) {
	  return clippingParent === viewport ? rectToClientRect(getViewportRect(element, strategy)) : isElement(clippingParent) ? getInnerBoundingClientRect(clippingParent, strategy) : rectToClientRect(getDocumentRect(getDocumentElement(element)));
	} // A "clipping parent" is an overflowable container with the characteristic of
	// clipping (or hiding) overflowing elements with a position different from
	// `initial`


	function getClippingParents(element) {
	  var clippingParents = listScrollParents(getParentNode(element));
	  var canEscapeClipping = ['absolute', 'fixed'].indexOf(getComputedStyle$1(element).position) >= 0;
	  var clipperElement = canEscapeClipping && isHTMLElement(element) ? getOffsetParent(element) : element;

	  if (!isElement(clipperElement)) {
	    return [];
	  } // $FlowFixMe[incompatible-return]: https://github.com/facebook/flow/issues/1414


	  return clippingParents.filter(function (clippingParent) {
	    return isElement(clippingParent) && contains(clippingParent, clipperElement) && getNodeName(clippingParent) !== 'body';
	  });
	} // Gets the maximum area that the element is visible in due to any number of
	// clipping parents


	function getClippingRect(element, boundary, rootBoundary, strategy) {
	  var mainClippingParents = boundary === 'clippingParents' ? getClippingParents(element) : [].concat(boundary);
	  var clippingParents = [].concat(mainClippingParents, [rootBoundary]);
	  var firstClippingParent = clippingParents[0];
	  var clippingRect = clippingParents.reduce(function (accRect, clippingParent) {
	    var rect = getClientRectFromMixedType(element, clippingParent, strategy);
	    accRect.top = max(rect.top, accRect.top);
	    accRect.right = min(rect.right, accRect.right);
	    accRect.bottom = min(rect.bottom, accRect.bottom);
	    accRect.left = max(rect.left, accRect.left);
	    return accRect;
	  }, getClientRectFromMixedType(element, firstClippingParent, strategy));
	  clippingRect.width = clippingRect.right - clippingRect.left;
	  clippingRect.height = clippingRect.bottom - clippingRect.top;
	  clippingRect.x = clippingRect.left;
	  clippingRect.y = clippingRect.top;
	  return clippingRect;
	}

	function computeOffsets(_ref) {
	  var reference = _ref.reference,
	      element = _ref.element,
	      placement = _ref.placement;
	  var basePlacement = placement ? getBasePlacement(placement) : null;
	  var variation = placement ? getVariation(placement) : null;
	  var commonX = reference.x + reference.width / 2 - element.width / 2;
	  var commonY = reference.y + reference.height / 2 - element.height / 2;
	  var offsets;

	  switch (basePlacement) {
	    case top:
	      offsets = {
	        x: commonX,
	        y: reference.y - element.height
	      };
	      break;

	    case bottom:
	      offsets = {
	        x: commonX,
	        y: reference.y + reference.height
	      };
	      break;

	    case right:
	      offsets = {
	        x: reference.x + reference.width,
	        y: commonY
	      };
	      break;

	    case left:
	      offsets = {
	        x: reference.x - element.width,
	        y: commonY
	      };
	      break;

	    default:
	      offsets = {
	        x: reference.x,
	        y: reference.y
	      };
	  }

	  var mainAxis = basePlacement ? getMainAxisFromPlacement(basePlacement) : null;

	  if (mainAxis != null) {
	    var len = mainAxis === 'y' ? 'height' : 'width';

	    switch (variation) {
	      case start:
	        offsets[mainAxis] = offsets[mainAxis] - (reference[len] / 2 - element[len] / 2);
	        break;

	      case end:
	        offsets[mainAxis] = offsets[mainAxis] + (reference[len] / 2 - element[len] / 2);
	        break;
	    }
	  }

	  return offsets;
	}

	function detectOverflow(state, options) {
	  if (options === void 0) {
	    options = {};
	  }

	  var _options = options,
	      _options$placement = _options.placement,
	      placement = _options$placement === void 0 ? state.placement : _options$placement,
	      _options$strategy = _options.strategy,
	      strategy = _options$strategy === void 0 ? state.strategy : _options$strategy,
	      _options$boundary = _options.boundary,
	      boundary = _options$boundary === void 0 ? clippingParents : _options$boundary,
	      _options$rootBoundary = _options.rootBoundary,
	      rootBoundary = _options$rootBoundary === void 0 ? viewport : _options$rootBoundary,
	      _options$elementConte = _options.elementContext,
	      elementContext = _options$elementConte === void 0 ? popper : _options$elementConte,
	      _options$altBoundary = _options.altBoundary,
	      altBoundary = _options$altBoundary === void 0 ? false : _options$altBoundary,
	      _options$padding = _options.padding,
	      padding = _options$padding === void 0 ? 0 : _options$padding;
	  var paddingObject = mergePaddingObject(typeof padding !== 'number' ? padding : expandToHashMap(padding, basePlacements));
	  var altContext = elementContext === popper ? reference : popper;
	  var popperRect = state.rects.popper;
	  var element = state.elements[altBoundary ? altContext : elementContext];
	  var clippingClientRect = getClippingRect(isElement(element) ? element : element.contextElement || getDocumentElement(state.elements.popper), boundary, rootBoundary, strategy);
	  var referenceClientRect = getBoundingClientRect(state.elements.reference);
	  var popperOffsets = computeOffsets({
	    reference: referenceClientRect,
	    element: popperRect,
	    strategy: 'absolute',
	    placement: placement
	  });
	  var popperClientRect = rectToClientRect(Object.assign({}, popperRect, popperOffsets));
	  var elementClientRect = elementContext === popper ? popperClientRect : referenceClientRect; // positive = overflowing the clipping rect
	  // 0 or negative = within the clipping rect

	  var overflowOffsets = {
	    top: clippingClientRect.top - elementClientRect.top + paddingObject.top,
	    bottom: elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom,
	    left: clippingClientRect.left - elementClientRect.left + paddingObject.left,
	    right: elementClientRect.right - clippingClientRect.right + paddingObject.right
	  };
	  var offsetData = state.modifiersData.offset; // Offsets can be applied only to the popper element

	  if (elementContext === popper && offsetData) {
	    var offset = offsetData[placement];
	    Object.keys(overflowOffsets).forEach(function (key) {
	      var multiply = [right, bottom].indexOf(key) >= 0 ? 1 : -1;
	      var axis = [top, bottom].indexOf(key) >= 0 ? 'y' : 'x';
	      overflowOffsets[key] += offset[axis] * multiply;
	    });
	  }

	  return overflowOffsets;
	}

	function computeAutoPlacement(state, options) {
	  if (options === void 0) {
	    options = {};
	  }

	  var _options = options,
	      placement = _options.placement,
	      boundary = _options.boundary,
	      rootBoundary = _options.rootBoundary,
	      padding = _options.padding,
	      flipVariations = _options.flipVariations,
	      _options$allowedAutoP = _options.allowedAutoPlacements,
	      allowedAutoPlacements = _options$allowedAutoP === void 0 ? placements : _options$allowedAutoP;
	  var variation = getVariation(placement);
	  var placements$1 = variation ? flipVariations ? variationPlacements : variationPlacements.filter(function (placement) {
	    return getVariation(placement) === variation;
	  }) : basePlacements;
	  var allowedPlacements = placements$1.filter(function (placement) {
	    return allowedAutoPlacements.indexOf(placement) >= 0;
	  });

	  if (allowedPlacements.length === 0) {
	    allowedPlacements = placements$1;
	  } // $FlowFixMe[incompatible-type]: Flow seems to have problems with two array unions...


	  var overflows = allowedPlacements.reduce(function (acc, placement) {
	    acc[placement] = detectOverflow(state, {
	      placement: placement,
	      boundary: boundary,
	      rootBoundary: rootBoundary,
	      padding: padding
	    })[getBasePlacement(placement)];
	    return acc;
	  }, {});
	  return Object.keys(overflows).sort(function (a, b) {
	    return overflows[a] - overflows[b];
	  });
	}

	function getExpandedFallbackPlacements(placement) {
	  if (getBasePlacement(placement) === auto) {
	    return [];
	  }

	  var oppositePlacement = getOppositePlacement(placement);
	  return [getOppositeVariationPlacement(placement), oppositePlacement, getOppositeVariationPlacement(oppositePlacement)];
	}

	function flip(_ref) {
	  var state = _ref.state,
	      options = _ref.options,
	      name = _ref.name;

	  if (state.modifiersData[name]._skip) {
	    return;
	  }

	  var _options$mainAxis = options.mainAxis,
	      checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis,
	      _options$altAxis = options.altAxis,
	      checkAltAxis = _options$altAxis === void 0 ? true : _options$altAxis,
	      specifiedFallbackPlacements = options.fallbackPlacements,
	      padding = options.padding,
	      boundary = options.boundary,
	      rootBoundary = options.rootBoundary,
	      altBoundary = options.altBoundary,
	      _options$flipVariatio = options.flipVariations,
	      flipVariations = _options$flipVariatio === void 0 ? true : _options$flipVariatio,
	      allowedAutoPlacements = options.allowedAutoPlacements;
	  var preferredPlacement = state.options.placement;
	  var basePlacement = getBasePlacement(preferredPlacement);
	  var isBasePlacement = basePlacement === preferredPlacement;
	  var fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipVariations ? [getOppositePlacement(preferredPlacement)] : getExpandedFallbackPlacements(preferredPlacement));
	  var placements = [preferredPlacement].concat(fallbackPlacements).reduce(function (acc, placement) {
	    return acc.concat(getBasePlacement(placement) === auto ? computeAutoPlacement(state, {
	      placement: placement,
	      boundary: boundary,
	      rootBoundary: rootBoundary,
	      padding: padding,
	      flipVariations: flipVariations,
	      allowedAutoPlacements: allowedAutoPlacements
	    }) : placement);
	  }, []);
	  var referenceRect = state.rects.reference;
	  var popperRect = state.rects.popper;
	  var checksMap = new Map();
	  var makeFallbackChecks = true;
	  var firstFittingPlacement = placements[0];

	  for (var i = 0; i < placements.length; i++) {
	    var placement = placements[i];

	    var _basePlacement = getBasePlacement(placement);

	    var isStartVariation = getVariation(placement) === start;
	    var isVertical = [top, bottom].indexOf(_basePlacement) >= 0;
	    var len = isVertical ? 'width' : 'height';
	    var overflow = detectOverflow(state, {
	      placement: placement,
	      boundary: boundary,
	      rootBoundary: rootBoundary,
	      altBoundary: altBoundary,
	      padding: padding
	    });
	    var mainVariationSide = isVertical ? isStartVariation ? right : left : isStartVariation ? bottom : top;

	    if (referenceRect[len] > popperRect[len]) {
	      mainVariationSide = getOppositePlacement(mainVariationSide);
	    }

	    var altVariationSide = getOppositePlacement(mainVariationSide);
	    var checks = [];

	    if (checkMainAxis) {
	      checks.push(overflow[_basePlacement] <= 0);
	    }

	    if (checkAltAxis) {
	      checks.push(overflow[mainVariationSide] <= 0, overflow[altVariationSide] <= 0);
	    }

	    if (checks.every(function (check) {
	      return check;
	    })) {
	      firstFittingPlacement = placement;
	      makeFallbackChecks = false;
	      break;
	    }

	    checksMap.set(placement, checks);
	  }

	  if (makeFallbackChecks) {
	    // `2` may be desired in some cases – research later
	    var numberOfChecks = flipVariations ? 3 : 1;

	    var _loop = function _loop(_i) {
	      var fittingPlacement = placements.find(function (placement) {
	        var checks = checksMap.get(placement);

	        if (checks) {
	          return checks.slice(0, _i).every(function (check) {
	            return check;
	          });
	        }
	      });

	      if (fittingPlacement) {
	        firstFittingPlacement = fittingPlacement;
	        return "break";
	      }
	    };

	    for (var _i = numberOfChecks; _i > 0; _i--) {
	      var _ret = _loop(_i);

	      if (_ret === "break") break;
	    }
	  }

	  if (state.placement !== firstFittingPlacement) {
	    state.modifiersData[name]._skip = true;
	    state.placement = firstFittingPlacement;
	    state.reset = true;
	  }
	} // eslint-disable-next-line import/no-unused-modules


	var flip$1 = {
	  name: 'flip',
	  enabled: true,
	  phase: 'main',
	  fn: flip,
	  requiresIfExists: ['offset'],
	  data: {
	    _skip: false
	  }
	};

	function getSideOffsets(overflow, rect, preventedOffsets) {
	  if (preventedOffsets === void 0) {
	    preventedOffsets = {
	      x: 0,
	      y: 0
	    };
	  }

	  return {
	    top: overflow.top - rect.height - preventedOffsets.y,
	    right: overflow.right - rect.width + preventedOffsets.x,
	    bottom: overflow.bottom - rect.height + preventedOffsets.y,
	    left: overflow.left - rect.width - preventedOffsets.x
	  };
	}

	function isAnySideFullyClipped(overflow) {
	  return [top, right, bottom, left].some(function (side) {
	    return overflow[side] >= 0;
	  });
	}

	function hide(_ref) {
	  var state = _ref.state,
	      name = _ref.name;
	  var referenceRect = state.rects.reference;
	  var popperRect = state.rects.popper;
	  var preventedOffsets = state.modifiersData.preventOverflow;
	  var referenceOverflow = detectOverflow(state, {
	    elementContext: 'reference'
	  });
	  var popperAltOverflow = detectOverflow(state, {
	    altBoundary: true
	  });
	  var referenceClippingOffsets = getSideOffsets(referenceOverflow, referenceRect);
	  var popperEscapeOffsets = getSideOffsets(popperAltOverflow, popperRect, preventedOffsets);
	  var isReferenceHidden = isAnySideFullyClipped(referenceClippingOffsets);
	  var hasPopperEscaped = isAnySideFullyClipped(popperEscapeOffsets);
	  state.modifiersData[name] = {
	    referenceClippingOffsets: referenceClippingOffsets,
	    popperEscapeOffsets: popperEscapeOffsets,
	    isReferenceHidden: isReferenceHidden,
	    hasPopperEscaped: hasPopperEscaped
	  };
	  state.attributes.popper = Object.assign({}, state.attributes.popper, {
	    'data-popper-reference-hidden': isReferenceHidden,
	    'data-popper-escaped': hasPopperEscaped
	  });
	} // eslint-disable-next-line import/no-unused-modules


	var hide$1 = {
	  name: 'hide',
	  enabled: true,
	  phase: 'main',
	  requiresIfExists: ['preventOverflow'],
	  fn: hide
	};

	function distanceAndSkiddingToXY(placement, rects, offset) {
	  var basePlacement = getBasePlacement(placement);
	  var invertDistance = [left, top].indexOf(basePlacement) >= 0 ? -1 : 1;

	  var _ref = typeof offset === 'function' ? offset(Object.assign({}, rects, {
	    placement: placement
	  })) : offset,
	      skidding = _ref[0],
	      distance = _ref[1];

	  skidding = skidding || 0;
	  distance = (distance || 0) * invertDistance;
	  return [left, right].indexOf(basePlacement) >= 0 ? {
	    x: distance,
	    y: skidding
	  } : {
	    x: skidding,
	    y: distance
	  };
	}

	function offset(_ref2) {
	  var state = _ref2.state,
	      options = _ref2.options,
	      name = _ref2.name;
	  var _options$offset = options.offset,
	      offset = _options$offset === void 0 ? [0, 0] : _options$offset;
	  var data = placements.reduce(function (acc, placement) {
	    acc[placement] = distanceAndSkiddingToXY(placement, state.rects, offset);
	    return acc;
	  }, {});
	  var _data$state$placement = data[state.placement],
	      x = _data$state$placement.x,
	      y = _data$state$placement.y;

	  if (state.modifiersData.popperOffsets != null) {
	    state.modifiersData.popperOffsets.x += x;
	    state.modifiersData.popperOffsets.y += y;
	  }

	  state.modifiersData[name] = data;
	} // eslint-disable-next-line import/no-unused-modules


	var offset$1 = {
	  name: 'offset',
	  enabled: true,
	  phase: 'main',
	  requires: ['popperOffsets'],
	  fn: offset
	};

	function popperOffsets(_ref) {
	  var state = _ref.state,
	      name = _ref.name;
	  // Offsets are the actual position the popper needs to have to be
	  // properly positioned near its reference element
	  // This is the most basic placement, and will be adjusted by
	  // the modifiers in the next step
	  state.modifiersData[name] = computeOffsets({
	    reference: state.rects.reference,
	    element: state.rects.popper,
	    strategy: 'absolute',
	    placement: state.placement
	  });
	} // eslint-disable-next-line import/no-unused-modules


	var popperOffsets$1 = {
	  name: 'popperOffsets',
	  enabled: true,
	  phase: 'read',
	  fn: popperOffsets,
	  data: {}
	};

	function getAltAxis(axis) {
	  return axis === 'x' ? 'y' : 'x';
	}

	function preventOverflow(_ref) {
	  var state = _ref.state,
	      options = _ref.options,
	      name = _ref.name;
	  var _options$mainAxis = options.mainAxis,
	      checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis,
	      _options$altAxis = options.altAxis,
	      checkAltAxis = _options$altAxis === void 0 ? false : _options$altAxis,
	      boundary = options.boundary,
	      rootBoundary = options.rootBoundary,
	      altBoundary = options.altBoundary,
	      padding = options.padding,
	      _options$tether = options.tether,
	      tether = _options$tether === void 0 ? true : _options$tether,
	      _options$tetherOffset = options.tetherOffset,
	      tetherOffset = _options$tetherOffset === void 0 ? 0 : _options$tetherOffset;
	  var overflow = detectOverflow(state, {
	    boundary: boundary,
	    rootBoundary: rootBoundary,
	    padding: padding,
	    altBoundary: altBoundary
	  });
	  var basePlacement = getBasePlacement(state.placement);
	  var variation = getVariation(state.placement);
	  var isBasePlacement = !variation;
	  var mainAxis = getMainAxisFromPlacement(basePlacement);
	  var altAxis = getAltAxis(mainAxis);
	  var popperOffsets = state.modifiersData.popperOffsets;
	  var referenceRect = state.rects.reference;
	  var popperRect = state.rects.popper;
	  var tetherOffsetValue = typeof tetherOffset === 'function' ? tetherOffset(Object.assign({}, state.rects, {
	    placement: state.placement
	  })) : tetherOffset;
	  var normalizedTetherOffsetValue = typeof tetherOffsetValue === 'number' ? {
	    mainAxis: tetherOffsetValue,
	    altAxis: tetherOffsetValue
	  } : Object.assign({
	    mainAxis: 0,
	    altAxis: 0
	  }, tetherOffsetValue);
	  var offsetModifierState = state.modifiersData.offset ? state.modifiersData.offset[state.placement] : null;
	  var data = {
	    x: 0,
	    y: 0
	  };

	  if (!popperOffsets) {
	    return;
	  }

	  if (checkMainAxis) {
	    var _offsetModifierState$;

	    var mainSide = mainAxis === 'y' ? top : left;
	    var altSide = mainAxis === 'y' ? bottom : right;
	    var len = mainAxis === 'y' ? 'height' : 'width';
	    var offset = popperOffsets[mainAxis];
	    var min$1 = offset + overflow[mainSide];
	    var max$1 = offset - overflow[altSide];
	    var additive = tether ? -popperRect[len] / 2 : 0;
	    var minLen = variation === start ? referenceRect[len] : popperRect[len];
	    var maxLen = variation === start ? -popperRect[len] : -referenceRect[len]; // We need to include the arrow in the calculation so the arrow doesn't go
	    // outside the reference bounds

	    var arrowElement = state.elements.arrow;
	    var arrowRect = tether && arrowElement ? getLayoutRect(arrowElement) : {
	      width: 0,
	      height: 0
	    };
	    var arrowPaddingObject = state.modifiersData['arrow#persistent'] ? state.modifiersData['arrow#persistent'].padding : getFreshSideObject();
	    var arrowPaddingMin = arrowPaddingObject[mainSide];
	    var arrowPaddingMax = arrowPaddingObject[altSide]; // If the reference length is smaller than the arrow length, we don't want
	    // to include its full size in the calculation. If the reference is small
	    // and near the edge of a boundary, the popper can overflow even if the
	    // reference is not overflowing as well (e.g. virtual elements with no
	    // width or height)

	    var arrowLen = within(0, referenceRect[len], arrowRect[len]);
	    var minOffset = isBasePlacement ? referenceRect[len] / 2 - additive - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis : minLen - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis;
	    var maxOffset = isBasePlacement ? -referenceRect[len] / 2 + additive + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis : maxLen + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis;
	    var arrowOffsetParent = state.elements.arrow && getOffsetParent(state.elements.arrow);
	    var clientOffset = arrowOffsetParent ? mainAxis === 'y' ? arrowOffsetParent.clientTop || 0 : arrowOffsetParent.clientLeft || 0 : 0;
	    var offsetModifierValue = (_offsetModifierState$ = offsetModifierState == null ? void 0 : offsetModifierState[mainAxis]) != null ? _offsetModifierState$ : 0;
	    var tetherMin = offset + minOffset - offsetModifierValue - clientOffset;
	    var tetherMax = offset + maxOffset - offsetModifierValue;
	    var preventedOffset = within(tether ? min(min$1, tetherMin) : min$1, offset, tether ? max(max$1, tetherMax) : max$1);
	    popperOffsets[mainAxis] = preventedOffset;
	    data[mainAxis] = preventedOffset - offset;
	  }

	  if (checkAltAxis) {
	    var _offsetModifierState$2;

	    var _mainSide = mainAxis === 'x' ? top : left;

	    var _altSide = mainAxis === 'x' ? bottom : right;

	    var _offset = popperOffsets[altAxis];

	    var _len = altAxis === 'y' ? 'height' : 'width';

	    var _min = _offset + overflow[_mainSide];

	    var _max = _offset - overflow[_altSide];

	    var isOriginSide = [top, left].indexOf(basePlacement) !== -1;

	    var _offsetModifierValue = (_offsetModifierState$2 = offsetModifierState == null ? void 0 : offsetModifierState[altAxis]) != null ? _offsetModifierState$2 : 0;

	    var _tetherMin = isOriginSide ? _min : _offset - referenceRect[_len] - popperRect[_len] - _offsetModifierValue + normalizedTetherOffsetValue.altAxis;

	    var _tetherMax = isOriginSide ? _offset + referenceRect[_len] + popperRect[_len] - _offsetModifierValue - normalizedTetherOffsetValue.altAxis : _max;

	    var _preventedOffset = tether && isOriginSide ? withinMaxClamp(_tetherMin, _offset, _tetherMax) : within(tether ? _tetherMin : _min, _offset, tether ? _tetherMax : _max);

	    popperOffsets[altAxis] = _preventedOffset;
	    data[altAxis] = _preventedOffset - _offset;
	  }

	  state.modifiersData[name] = data;
	} // eslint-disable-next-line import/no-unused-modules


	var preventOverflow$1 = {
	  name: 'preventOverflow',
	  enabled: true,
	  phase: 'main',
	  fn: preventOverflow,
	  requiresIfExists: ['offset']
	};

	function getHTMLElementScroll(element) {
	  return {
	    scrollLeft: element.scrollLeft,
	    scrollTop: element.scrollTop
	  };
	}

	function getNodeScroll(node) {
	  if (node === getWindow(node) || !isHTMLElement(node)) {
	    return getWindowScroll(node);
	  } else {
	    return getHTMLElementScroll(node);
	  }
	}

	function isElementScaled(element) {
	  var rect = element.getBoundingClientRect();
	  var scaleX = round(rect.width) / element.offsetWidth || 1;
	  var scaleY = round(rect.height) / element.offsetHeight || 1;
	  return scaleX !== 1 || scaleY !== 1;
	} // Returns the composite rect of an element relative to its offsetParent.
	// Composite means it takes into account transforms as well as layout.


	function getCompositeRect(elementOrVirtualElement, offsetParent, isFixed) {
	  if (isFixed === void 0) {
	    isFixed = false;
	  }

	  var isOffsetParentAnElement = isHTMLElement(offsetParent);
	  var offsetParentIsScaled = isHTMLElement(offsetParent) && isElementScaled(offsetParent);
	  var documentElement = getDocumentElement(offsetParent);
	  var rect = getBoundingClientRect(elementOrVirtualElement, offsetParentIsScaled, isFixed);
	  var scroll = {
	    scrollLeft: 0,
	    scrollTop: 0
	  };
	  var offsets = {
	    x: 0,
	    y: 0
	  };

	  if (isOffsetParentAnElement || !isOffsetParentAnElement && !isFixed) {
	    if (getNodeName(offsetParent) !== 'body' || // https://github.com/popperjs/popper-core/issues/1078
	    isScrollParent(documentElement)) {
	      scroll = getNodeScroll(offsetParent);
	    }

	    if (isHTMLElement(offsetParent)) {
	      offsets = getBoundingClientRect(offsetParent, true);
	      offsets.x += offsetParent.clientLeft;
	      offsets.y += offsetParent.clientTop;
	    } else if (documentElement) {
	      offsets.x = getWindowScrollBarX(documentElement);
	    }
	  }

	  return {
	    x: rect.left + scroll.scrollLeft - offsets.x,
	    y: rect.top + scroll.scrollTop - offsets.y,
	    width: rect.width,
	    height: rect.height
	  };
	}

	function order(modifiers) {
	  var map = new Map();
	  var visited = new Set();
	  var result = [];
	  modifiers.forEach(function (modifier) {
	    map.set(modifier.name, modifier);
	  }); // On visiting object, check for its dependencies and visit them recursively

	  function sort(modifier) {
	    visited.add(modifier.name);
	    var requires = [].concat(modifier.requires || [], modifier.requiresIfExists || []);
	    requires.forEach(function (dep) {
	      if (!visited.has(dep)) {
	        var depModifier = map.get(dep);

	        if (depModifier) {
	          sort(depModifier);
	        }
	      }
	    });
	    result.push(modifier);
	  }

	  modifiers.forEach(function (modifier) {
	    if (!visited.has(modifier.name)) {
	      // check for visited object
	      sort(modifier);
	    }
	  });
	  return result;
	}

	function orderModifiers(modifiers) {
	  // order based on dependencies
	  var orderedModifiers = order(modifiers); // order based on phase

	  return modifierPhases.reduce(function (acc, phase) {
	    return acc.concat(orderedModifiers.filter(function (modifier) {
	      return modifier.phase === phase;
	    }));
	  }, []);
	}

	function debounce(fn) {
	  var pending;
	  return function () {
	    if (!pending) {
	      pending = new Promise(function (resolve) {
	        Promise.resolve().then(function () {
	          pending = undefined;
	          resolve(fn());
	        });
	      });
	    }

	    return pending;
	  };
	}

	function mergeByName(modifiers) {
	  var merged = modifiers.reduce(function (merged, current) {
	    var existing = merged[current.name];
	    merged[current.name] = existing ? Object.assign({}, existing, current, {
	      options: Object.assign({}, existing.options, current.options),
	      data: Object.assign({}, existing.data, current.data)
	    }) : current;
	    return merged;
	  }, {}); // IE11 does not support Object.values

	  return Object.keys(merged).map(function (key) {
	    return merged[key];
	  });
	}

	var DEFAULT_OPTIONS = {
	  placement: 'bottom',
	  modifiers: [],
	  strategy: 'absolute'
	};

	function areValidElements() {
	  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
	    args[_key] = arguments[_key];
	  }

	  return !args.some(function (element) {
	    return !(element && typeof element.getBoundingClientRect === 'function');
	  });
	}

	function popperGenerator(generatorOptions) {
	  if (generatorOptions === void 0) {
	    generatorOptions = {};
	  }

	  var _generatorOptions = generatorOptions,
	      _generatorOptions$def = _generatorOptions.defaultModifiers,
	      defaultModifiers = _generatorOptions$def === void 0 ? [] : _generatorOptions$def,
	      _generatorOptions$def2 = _generatorOptions.defaultOptions,
	      defaultOptions = _generatorOptions$def2 === void 0 ? DEFAULT_OPTIONS : _generatorOptions$def2;
	  return function createPopper(reference, popper, options) {
	    if (options === void 0) {
	      options = defaultOptions;
	    }

	    var state = {
	      placement: 'bottom',
	      orderedModifiers: [],
	      options: Object.assign({}, DEFAULT_OPTIONS, defaultOptions),
	      modifiersData: {},
	      elements: {
	        reference: reference,
	        popper: popper
	      },
	      attributes: {},
	      styles: {}
	    };
	    var effectCleanupFns = [];
	    var isDestroyed = false;
	    var instance = {
	      state: state,
	      setOptions: function setOptions(setOptionsAction) {
	        var options = typeof setOptionsAction === 'function' ? setOptionsAction(state.options) : setOptionsAction;
	        cleanupModifierEffects();
	        state.options = Object.assign({}, defaultOptions, state.options, options);
	        state.scrollParents = {
	          reference: isElement(reference) ? listScrollParents(reference) : reference.contextElement ? listScrollParents(reference.contextElement) : [],
	          popper: listScrollParents(popper)
	        }; // Orders the modifiers based on their dependencies and `phase`
	        // properties

	        var orderedModifiers = orderModifiers(mergeByName([].concat(defaultModifiers, state.options.modifiers))); // Strip out disabled modifiers

	        state.orderedModifiers = orderedModifiers.filter(function (m) {
	          return m.enabled;
	        });
	        runModifierEffects();
	        return instance.update();
	      },
	      // Sync update – it will always be executed, even if not necessary. This
	      // is useful for low frequency updates where sync behavior simplifies the
	      // logic.
	      // For high frequency updates (e.g. `resize` and `scroll` events), always
	      // prefer the async Popper#update method
	      forceUpdate: function forceUpdate() {
	        if (isDestroyed) {
	          return;
	        }

	        var _state$elements = state.elements,
	            reference = _state$elements.reference,
	            popper = _state$elements.popper; // Don't proceed if `reference` or `popper` are not valid elements
	        // anymore

	        if (!areValidElements(reference, popper)) {
	          return;
	        } // Store the reference and popper rects to be read by modifiers


	        state.rects = {
	          reference: getCompositeRect(reference, getOffsetParent(popper), state.options.strategy === 'fixed'),
	          popper: getLayoutRect(popper)
	        }; // Modifiers have the ability to reset the current update cycle. The
	        // most common use case for this is the `flip` modifier changing the
	        // placement, which then needs to re-run all the modifiers, because the
	        // logic was previously ran for the previous placement and is therefore
	        // stale/incorrect

	        state.reset = false;
	        state.placement = state.options.placement; // On each update cycle, the `modifiersData` property for each modifier
	        // is filled with the initial data specified by the modifier. This means
	        // it doesn't persist and is fresh on each update.
	        // To ensure persistent data, use `${name}#persistent`

	        state.orderedModifiers.forEach(function (modifier) {
	          return state.modifiersData[modifier.name] = Object.assign({}, modifier.data);
	        });

	        for (var index = 0; index < state.orderedModifiers.length; index++) {
	          if (state.reset === true) {
	            state.reset = false;
	            index = -1;
	            continue;
	          }

	          var _state$orderedModifie = state.orderedModifiers[index],
	              fn = _state$orderedModifie.fn,
	              _state$orderedModifie2 = _state$orderedModifie.options,
	              _options = _state$orderedModifie2 === void 0 ? {} : _state$orderedModifie2,
	              name = _state$orderedModifie.name;

	          if (typeof fn === 'function') {
	            state = fn({
	              state: state,
	              options: _options,
	              name: name,
	              instance: instance
	            }) || state;
	          }
	        }
	      },
	      // Async and optimistically optimized update – it will not be executed if
	      // not necessary (debounced to run at most once-per-tick)
	      update: debounce(function () {
	        return new Promise(function (resolve) {
	          instance.forceUpdate();
	          resolve(state);
	        });
	      }),
	      destroy: function destroy() {
	        cleanupModifierEffects();
	        isDestroyed = true;
	      }
	    };

	    if (!areValidElements(reference, popper)) {
	      return instance;
	    }

	    instance.setOptions(options).then(function (state) {
	      if (!isDestroyed && options.onFirstUpdate) {
	        options.onFirstUpdate(state);
	      }
	    }); // Modifiers have the ability to execute arbitrary code before the first
	    // update cycle runs. They will be executed in the same order as the update
	    // cycle. This is useful when a modifier adds some persistent data that
	    // other modifiers need to use, but the modifier is run after the dependent
	    // one.

	    function runModifierEffects() {
	      state.orderedModifiers.forEach(function (_ref) {
	        var name = _ref.name,
	            _ref$options = _ref.options,
	            options = _ref$options === void 0 ? {} : _ref$options,
	            effect = _ref.effect;

	        if (typeof effect === 'function') {
	          var cleanupFn = effect({
	            state: state,
	            name: name,
	            instance: instance,
	            options: options
	          });

	          var noopFn = function noopFn() {};

	          effectCleanupFns.push(cleanupFn || noopFn);
	        }
	      });
	    }

	    function cleanupModifierEffects() {
	      effectCleanupFns.forEach(function (fn) {
	        return fn();
	      });
	      effectCleanupFns = [];
	    }

	    return instance;
	  };
	}
	var createPopper$2 = /*#__PURE__*/popperGenerator(); // eslint-disable-next-line import/no-unused-modules

	var defaultModifiers$1 = [eventListeners, popperOffsets$1, computeStyles$1, applyStyles$1];
	var createPopper$1 = /*#__PURE__*/popperGenerator({
	  defaultModifiers: defaultModifiers$1
	}); // eslint-disable-next-line import/no-unused-modules

	var defaultModifiers = [eventListeners, popperOffsets$1, computeStyles$1, applyStyles$1, offset$1, flip$1, preventOverflow$1, arrow$1, hide$1];
	var createPopper = /*#__PURE__*/popperGenerator({
	  defaultModifiers: defaultModifiers
	}); // eslint-disable-next-line import/no-unused-modules

	var lib = /*#__PURE__*/Object.freeze({
		__proto__: null,
		popperGenerator: popperGenerator,
		detectOverflow: detectOverflow,
		createPopperBase: createPopper$2,
		createPopper: createPopper,
		createPopperLite: createPopper$1,
		top: top,
		bottom: bottom,
		right: right,
		left: left,
		auto: auto,
		basePlacements: basePlacements,
		start: start,
		end: end,
		clippingParents: clippingParents,
		viewport: viewport,
		popper: popper,
		reference: reference,
		variationPlacements: variationPlacements,
		placements: placements,
		beforeRead: beforeRead,
		read: read,
		afterRead: afterRead,
		beforeMain: beforeMain,
		main: main,
		afterMain: afterMain,
		beforeWrite: beforeWrite,
		write: write,
		afterWrite: afterWrite,
		modifierPhases: modifierPhases,
		applyStyles: applyStyles$1,
		arrow: arrow$1,
		computeStyles: computeStyles$1,
		eventListeners: eventListeners,
		flip: flip$1,
		hide: hide$1,
		offset: offset$1,
		popperOffsets: popperOffsets$1,
		preventOverflow: preventOverflow$1
	});

	var require$$0 = /*@__PURE__*/getAugmentedNamespace(lib);

	/*!
	  * Bootstrap dropdown.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(require$$0, baseComponent.exports, eventHandler.exports, manipulator.exports, selectorEngine.exports, util.exports) ;
	})(commonjsGlobal$1, (function (Popper, BaseComponent, EventHandler, Manipulator, SelectorEngine, index_js) {
	  function _interopNamespaceDefault(e) {
	    const n = Object.create(null, { [Symbol.toStringTag]: { value: 'Module' } });
	    if (e) {
	      for (const k in e) {
	        if (k !== 'default') {
	          const d = Object.getOwnPropertyDescriptor(e, k);
	          Object.defineProperty(n, k, d.get ? d : {
	            enumerable: true,
	            get: () => e[k]
	          });
	        }
	      }
	    }
	    n.default = e;
	    return Object.freeze(n);
	  }

	  const Popper__namespace = /*#__PURE__*/_interopNamespaceDefault(Popper);

	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap dropdown.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'dropdown';
	  const DATA_KEY = 'bs.dropdown';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const DATA_API_KEY = '.data-api';
	  const ESCAPE_KEY = 'Escape';
	  const TAB_KEY = 'Tab';
	  const ARROW_UP_KEY = 'ArrowUp';
	  const ARROW_DOWN_KEY = 'ArrowDown';
	  const RIGHT_MOUSE_BUTTON = 2; // MouseEvent.button value for the secondary button, usually the right button

	  const EVENT_HIDE = `hide${EVENT_KEY}`;
	  const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
	  const EVENT_SHOW = `show${EVENT_KEY}`;
	  const EVENT_SHOWN = `shown${EVENT_KEY}`;
	  const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;
	  const EVENT_KEYDOWN_DATA_API = `keydown${EVENT_KEY}${DATA_API_KEY}`;
	  const EVENT_KEYUP_DATA_API = `keyup${EVENT_KEY}${DATA_API_KEY}`;
	  const CLASS_NAME_SHOW = 'show';
	  const CLASS_NAME_DROPUP = 'dropup';
	  const CLASS_NAME_DROPEND = 'dropend';
	  const CLASS_NAME_DROPSTART = 'dropstart';
	  const CLASS_NAME_DROPUP_CENTER = 'dropup-center';
	  const CLASS_NAME_DROPDOWN_CENTER = 'dropdown-center';
	  const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="dropdown"]:not(.disabled):not(:disabled)';
	  const SELECTOR_DATA_TOGGLE_SHOWN = `${SELECTOR_DATA_TOGGLE}.${CLASS_NAME_SHOW}`;
	  const SELECTOR_MENU = '.dropdown-menu';
	  const SELECTOR_NAVBAR = '.navbar';
	  const SELECTOR_NAVBAR_NAV = '.navbar-nav';
	  const SELECTOR_VISIBLE_ITEMS = '.dropdown-menu .dropdown-item:not(.disabled):not(:disabled)';
	  const PLACEMENT_TOP = index_js.isRTL() ? 'top-end' : 'top-start';
	  const PLACEMENT_TOPEND = index_js.isRTL() ? 'top-start' : 'top-end';
	  const PLACEMENT_BOTTOM = index_js.isRTL() ? 'bottom-end' : 'bottom-start';
	  const PLACEMENT_BOTTOMEND = index_js.isRTL() ? 'bottom-start' : 'bottom-end';
	  const PLACEMENT_RIGHT = index_js.isRTL() ? 'left-start' : 'right-start';
	  const PLACEMENT_LEFT = index_js.isRTL() ? 'right-start' : 'left-start';
	  const PLACEMENT_TOPCENTER = 'top';
	  const PLACEMENT_BOTTOMCENTER = 'bottom';
	  const Default = {
	    autoClose: true,
	    boundary: 'clippingParents',
	    display: 'dynamic',
	    offset: [0, 2],
	    popperConfig: null,
	    reference: 'toggle'
	  };
	  const DefaultType = {
	    autoClose: '(boolean|string)',
	    boundary: '(string|element)',
	    display: 'string',
	    offset: '(array|string|function)',
	    popperConfig: '(null|object|function)',
	    reference: '(string|element|object)'
	  };

	  /**
	   * Class definition
	   */

	  class Dropdown extends BaseComponent {
	    constructor(element, config) {
	      super(element, config);
	      this._popper = null;
	      this._parent = this._element.parentNode; // dropdown wrapper
	      // TODO: v6 revert #37011 & change markup https://getbootstrap.com/docs/5.3/forms/input-group/
	      this._menu = SelectorEngine.next(this._element, SELECTOR_MENU)[0] || SelectorEngine.prev(this._element, SELECTOR_MENU)[0] || SelectorEngine.findOne(SELECTOR_MENU, this._parent);
	      this._inNavbar = this._detectNavbar();
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    toggle() {
	      return this._isShown() ? this.hide() : this.show();
	    }
	    show() {
	      if (index_js.isDisabled(this._element) || this._isShown()) {
	        return;
	      }
	      const relatedTarget = {
	        relatedTarget: this._element
	      };
	      const showEvent = EventHandler.trigger(this._element, EVENT_SHOW, relatedTarget);
	      if (showEvent.defaultPrevented) {
	        return;
	      }
	      this._createPopper();

	      // If this is a touch-enabled device we add extra
	      // empty mouseover listeners to the body's immediate children;
	      // only needed because of broken event delegation on iOS
	      // https://www.quirksmode.org/blog/archives/2014/02/mouse_event_bub.html
	      if ('ontouchstart' in document.documentElement && !this._parent.closest(SELECTOR_NAVBAR_NAV)) {
	        for (const element of [].concat(...document.body.children)) {
	          EventHandler.on(element, 'mouseover', index_js.noop);
	        }
	      }
	      this._element.focus();
	      this._element.setAttribute('aria-expanded', true);
	      this._menu.classList.add(CLASS_NAME_SHOW);
	      this._element.classList.add(CLASS_NAME_SHOW);
	      EventHandler.trigger(this._element, EVENT_SHOWN, relatedTarget);
	    }
	    hide() {
	      if (index_js.isDisabled(this._element) || !this._isShown()) {
	        return;
	      }
	      const relatedTarget = {
	        relatedTarget: this._element
	      };
	      this._completeHide(relatedTarget);
	    }
	    dispose() {
	      if (this._popper) {
	        this._popper.destroy();
	      }
	      super.dispose();
	    }
	    update() {
	      this._inNavbar = this._detectNavbar();
	      if (this._popper) {
	        this._popper.update();
	      }
	    }

	    // Private
	    _completeHide(relatedTarget) {
	      const hideEvent = EventHandler.trigger(this._element, EVENT_HIDE, relatedTarget);
	      if (hideEvent.defaultPrevented) {
	        return;
	      }

	      // If this is a touch-enabled device we remove the extra
	      // empty mouseover listeners we added for iOS support
	      if ('ontouchstart' in document.documentElement) {
	        for (const element of [].concat(...document.body.children)) {
	          EventHandler.off(element, 'mouseover', index_js.noop);
	        }
	      }
	      if (this._popper) {
	        this._popper.destroy();
	      }
	      this._menu.classList.remove(CLASS_NAME_SHOW);
	      this._element.classList.remove(CLASS_NAME_SHOW);
	      this._element.setAttribute('aria-expanded', 'false');
	      Manipulator.removeDataAttribute(this._menu, 'popper');
	      EventHandler.trigger(this._element, EVENT_HIDDEN, relatedTarget);
	    }
	    _getConfig(config) {
	      config = super._getConfig(config);
	      if (typeof config.reference === 'object' && !index_js.isElement(config.reference) && typeof config.reference.getBoundingClientRect !== 'function') {
	        // Popper virtual elements require a getBoundingClientRect method
	        throw new TypeError(`${NAME.toUpperCase()}: Option "reference" provided type "object" without a required "getBoundingClientRect" method.`);
	      }
	      return config;
	    }
	    _createPopper() {
	      if (typeof Popper__namespace === 'undefined') {
	        throw new TypeError('Bootstrap\'s dropdowns require Popper (https://popper.js.org/docs/v2/)');
	      }
	      let referenceElement = this._element;
	      if (this._config.reference === 'parent') {
	        referenceElement = this._parent;
	      } else if (index_js.isElement(this._config.reference)) {
	        referenceElement = index_js.getElement(this._config.reference);
	      } else if (typeof this._config.reference === 'object') {
	        referenceElement = this._config.reference;
	      }
	      const popperConfig = this._getPopperConfig();
	      this._popper = Popper__namespace.createPopper(referenceElement, this._menu, popperConfig);
	    }
	    _isShown() {
	      return this._menu.classList.contains(CLASS_NAME_SHOW);
	    }
	    _getPlacement() {
	      const parentDropdown = this._parent;
	      if (parentDropdown.classList.contains(CLASS_NAME_DROPEND)) {
	        return PLACEMENT_RIGHT;
	      }
	      if (parentDropdown.classList.contains(CLASS_NAME_DROPSTART)) {
	        return PLACEMENT_LEFT;
	      }
	      if (parentDropdown.classList.contains(CLASS_NAME_DROPUP_CENTER)) {
	        return PLACEMENT_TOPCENTER;
	      }
	      if (parentDropdown.classList.contains(CLASS_NAME_DROPDOWN_CENTER)) {
	        return PLACEMENT_BOTTOMCENTER;
	      }

	      // We need to trim the value because custom properties can also include spaces
	      const isEnd = getComputedStyle(this._menu).getPropertyValue('--bs-position').trim() === 'end';
	      if (parentDropdown.classList.contains(CLASS_NAME_DROPUP)) {
	        return isEnd ? PLACEMENT_TOPEND : PLACEMENT_TOP;
	      }
	      return isEnd ? PLACEMENT_BOTTOMEND : PLACEMENT_BOTTOM;
	    }
	    _detectNavbar() {
	      return this._element.closest(SELECTOR_NAVBAR) !== null;
	    }
	    _getOffset() {
	      const {
	        offset
	      } = this._config;
	      if (typeof offset === 'string') {
	        return offset.split(',').map(value => Number.parseInt(value, 10));
	      }
	      if (typeof offset === 'function') {
	        return popperData => offset(popperData, this._element);
	      }
	      return offset;
	    }
	    _getPopperConfig() {
	      const defaultBsPopperConfig = {
	        placement: this._getPlacement(),
	        modifiers: [{
	          name: 'preventOverflow',
	          options: {
	            boundary: this._config.boundary
	          }
	        }, {
	          name: 'offset',
	          options: {
	            offset: this._getOffset()
	          }
	        }]
	      };

	      // Disable Popper if we have a static display or Dropdown is in Navbar
	      if (this._inNavbar || this._config.display === 'static') {
	        Manipulator.setDataAttribute(this._menu, 'popper', 'static'); // TODO: v6 remove
	        defaultBsPopperConfig.modifiers = [{
	          name: 'applyStyles',
	          enabled: false
	        }];
	      }
	      return {
	        ...defaultBsPopperConfig,
	        ...index_js.execute(this._config.popperConfig, [undefined, defaultBsPopperConfig])
	      };
	    }
	    _selectMenuItem({
	      key,
	      target
	    }) {
	      const items = SelectorEngine.find(SELECTOR_VISIBLE_ITEMS, this._menu).filter(element => index_js.isVisible(element));
	      if (!items.length) {
	        return;
	      }

	      // if target isn't included in items (e.g. when expanding the dropdown)
	      // allow cycling to get the last item in case key equals ARROW_UP_KEY
	      index_js.getNextActiveElement(items, target, key === ARROW_DOWN_KEY, !items.includes(target)).focus();
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Dropdown.getOrCreateInstance(this, config);
	        if (typeof config !== 'string') {
	          return;
	        }
	        if (typeof data[config] === 'undefined') {
	          throw new TypeError(`No method named "${config}"`);
	        }
	        data[config]();
	      });
	    }
	    static clearMenus(event) {
	      if (event.button === RIGHT_MOUSE_BUTTON || event.type === 'keyup' && event.key !== TAB_KEY) {
	        return;
	      }
	      const openToggles = SelectorEngine.find(SELECTOR_DATA_TOGGLE_SHOWN);
	      for (const toggle of openToggles) {
	        const context = Dropdown.getInstance(toggle);
	        if (!context || context._config.autoClose === false) {
	          continue;
	        }
	        const composedPath = event.composedPath();
	        const isMenuTarget = composedPath.includes(context._menu);
	        if (composedPath.includes(context._element) || context._config.autoClose === 'inside' && !isMenuTarget || context._config.autoClose === 'outside' && isMenuTarget) {
	          continue;
	        }

	        // Tab navigation through the dropdown menu or events from contained inputs shouldn't close the menu
	        if (context._menu.contains(event.target) && (event.type === 'keyup' && event.key === TAB_KEY || /input|select|option|textarea|form/i.test(event.target.tagName))) {
	          continue;
	        }
	        const relatedTarget = {
	          relatedTarget: context._element
	        };
	        if (event.type === 'click') {
	          relatedTarget.clickEvent = event;
	        }
	        context._completeHide(relatedTarget);
	      }
	    }
	    static dataApiKeydownHandler(event) {
	      // If not an UP | DOWN | ESCAPE key => not a dropdown command
	      // If input/textarea && if key is other than ESCAPE => not a dropdown command

	      const isInput = /input|textarea/i.test(event.target.tagName);
	      const isEscapeEvent = event.key === ESCAPE_KEY;
	      const isUpOrDownEvent = [ARROW_UP_KEY, ARROW_DOWN_KEY].includes(event.key);
	      if (!isUpOrDownEvent && !isEscapeEvent) {
	        return;
	      }
	      if (isInput && !isEscapeEvent) {
	        return;
	      }
	      event.preventDefault();

	      // TODO: v6 revert #37011 & change markup https://getbootstrap.com/docs/5.3/forms/input-group/
	      const getToggleButton = this.matches(SELECTOR_DATA_TOGGLE) ? this : SelectorEngine.prev(this, SELECTOR_DATA_TOGGLE)[0] || SelectorEngine.next(this, SELECTOR_DATA_TOGGLE)[0] || SelectorEngine.findOne(SELECTOR_DATA_TOGGLE, event.delegateTarget.parentNode);
	      const instance = Dropdown.getOrCreateInstance(getToggleButton);
	      if (isUpOrDownEvent) {
	        event.stopPropagation();
	        instance.show();
	        instance._selectMenuItem(event);
	        return;
	      }
	      if (instance._isShown()) {
	        // else is escape and we check if it is shown
	        event.stopPropagation();
	        instance.hide();
	        getToggleButton.focus();
	      }
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  EventHandler.on(document, EVENT_KEYDOWN_DATA_API, SELECTOR_DATA_TOGGLE, Dropdown.dataApiKeydownHandler);
	  EventHandler.on(document, EVENT_KEYDOWN_DATA_API, SELECTOR_MENU, Dropdown.dataApiKeydownHandler);
	  EventHandler.on(document, EVENT_CLICK_DATA_API, Dropdown.clearMenus);
	  EventHandler.on(document, EVENT_KEYUP_DATA_API, Dropdown.clearMenus);
	  EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function (event) {
	    event.preventDefault();
	    Dropdown.getOrCreateInstance(this).toggle();
	  });

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Dropdown);

	  return Dropdown;

	}));

	}(dropdown$1));

	var dropdown = dropdown$1.exports;

	var modal$1 = {exports: {}};

	var backdrop = {exports: {}};

	/*!
	  * Bootstrap backdrop.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(eventHandler.exports, config$1.exports, util.exports) ;
	})(commonjsGlobal$1, (function (EventHandler, Config, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/backdrop.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'backdrop';
	  const CLASS_NAME_FADE = 'fade';
	  const CLASS_NAME_SHOW = 'show';
	  const EVENT_MOUSEDOWN = `mousedown.bs.${NAME}`;
	  const Default = {
	    className: 'modal-backdrop',
	    clickCallback: null,
	    isAnimated: false,
	    isVisible: true,
	    // if false, we use the backdrop helper without adding any element to the dom
	    rootElement: 'body' // give the choice to place backdrop under different elements
	  };
	  const DefaultType = {
	    className: 'string',
	    clickCallback: '(function|null)',
	    isAnimated: 'boolean',
	    isVisible: 'boolean',
	    rootElement: '(element|string)'
	  };

	  /**
	   * Class definition
	   */

	  class Backdrop extends Config {
	    constructor(config) {
	      super();
	      this._config = this._getConfig(config);
	      this._isAppended = false;
	      this._element = null;
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    show(callback) {
	      if (!this._config.isVisible) {
	        index_js.execute(callback);
	        return;
	      }
	      this._append();
	      const element = this._getElement();
	      if (this._config.isAnimated) {
	        index_js.reflow(element);
	      }
	      element.classList.add(CLASS_NAME_SHOW);
	      this._emulateAnimation(() => {
	        index_js.execute(callback);
	      });
	    }
	    hide(callback) {
	      if (!this._config.isVisible) {
	        index_js.execute(callback);
	        return;
	      }
	      this._getElement().classList.remove(CLASS_NAME_SHOW);
	      this._emulateAnimation(() => {
	        this.dispose();
	        index_js.execute(callback);
	      });
	    }
	    dispose() {
	      if (!this._isAppended) {
	        return;
	      }
	      EventHandler.off(this._element, EVENT_MOUSEDOWN);
	      this._element.remove();
	      this._isAppended = false;
	    }

	    // Private
	    _getElement() {
	      if (!this._element) {
	        const backdrop = document.createElement('div');
	        backdrop.className = this._config.className;
	        if (this._config.isAnimated) {
	          backdrop.classList.add(CLASS_NAME_FADE);
	        }
	        this._element = backdrop;
	      }
	      return this._element;
	    }
	    _configAfterMerge(config) {
	      // use getElement() with the default "body" to get a fresh Element on each instantiation
	      config.rootElement = index_js.getElement(config.rootElement);
	      return config;
	    }
	    _append() {
	      if (this._isAppended) {
	        return;
	      }
	      const element = this._getElement();
	      this._config.rootElement.append(element);
	      EventHandler.on(element, EVENT_MOUSEDOWN, () => {
	        index_js.execute(this._config.clickCallback);
	      });
	      this._isAppended = true;
	    }
	    _emulateAnimation(callback) {
	      index_js.executeAfterTransition(callback, this._getElement(), this._config.isAnimated);
	    }
	  }

	  return Backdrop;

	}));

	}(backdrop));

	var focustrap = {exports: {}};

	/*!
	  * Bootstrap focustrap.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(eventHandler.exports, selectorEngine.exports, config$1.exports) ;
	})(commonjsGlobal$1, (function (EventHandler, SelectorEngine, Config) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/focustrap.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'focustrap';
	  const DATA_KEY = 'bs.focustrap';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const EVENT_FOCUSIN = `focusin${EVENT_KEY}`;
	  const EVENT_KEYDOWN_TAB = `keydown.tab${EVENT_KEY}`;
	  const TAB_KEY = 'Tab';
	  const TAB_NAV_FORWARD = 'forward';
	  const TAB_NAV_BACKWARD = 'backward';
	  const Default = {
	    autofocus: true,
	    trapElement: null // The element to trap focus inside of
	  };
	  const DefaultType = {
	    autofocus: 'boolean',
	    trapElement: 'element'
	  };

	  /**
	   * Class definition
	   */

	  class FocusTrap extends Config {
	    constructor(config) {
	      super();
	      this._config = this._getConfig(config);
	      this._isActive = false;
	      this._lastTabNavDirection = null;
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    activate() {
	      if (this._isActive) {
	        return;
	      }
	      if (this._config.autofocus) {
	        this._config.trapElement.focus();
	      }
	      EventHandler.off(document, EVENT_KEY); // guard against infinite focus loop
	      EventHandler.on(document, EVENT_FOCUSIN, event => this._handleFocusin(event));
	      EventHandler.on(document, EVENT_KEYDOWN_TAB, event => this._handleKeydown(event));
	      this._isActive = true;
	    }
	    deactivate() {
	      if (!this._isActive) {
	        return;
	      }
	      this._isActive = false;
	      EventHandler.off(document, EVENT_KEY);
	    }

	    // Private
	    _handleFocusin(event) {
	      const {
	        trapElement
	      } = this._config;
	      if (event.target === document || event.target === trapElement || trapElement.contains(event.target)) {
	        return;
	      }
	      const elements = SelectorEngine.focusableChildren(trapElement);
	      if (elements.length === 0) {
	        trapElement.focus();
	      } else if (this._lastTabNavDirection === TAB_NAV_BACKWARD) {
	        elements[elements.length - 1].focus();
	      } else {
	        elements[0].focus();
	      }
	    }
	    _handleKeydown(event) {
	      if (event.key !== TAB_KEY) {
	        return;
	      }
	      this._lastTabNavDirection = event.shiftKey ? TAB_NAV_BACKWARD : TAB_NAV_FORWARD;
	    }
	  }

	  return FocusTrap;

	}));

	}(focustrap));

	var scrollbar = {exports: {}};

	/*!
	  * Bootstrap scrollbar.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(manipulator.exports, selectorEngine.exports, util.exports) ;
	})(commonjsGlobal$1, (function (Manipulator, SelectorEngine, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/scrollBar.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const SELECTOR_FIXED_CONTENT = '.fixed-top, .fixed-bottom, .is-fixed, .sticky-top';
	  const SELECTOR_STICKY_CONTENT = '.sticky-top';
	  const PROPERTY_PADDING = 'padding-right';
	  const PROPERTY_MARGIN = 'margin-right';

	  /**
	   * Class definition
	   */

	  class ScrollBarHelper {
	    constructor() {
	      this._element = document.body;
	    }

	    // Public
	    getWidth() {
	      // https://developer.mozilla.org/en-US/docs/Web/API/Window/innerWidth#usage_notes
	      const documentWidth = document.documentElement.clientWidth;
	      return Math.abs(window.innerWidth - documentWidth);
	    }
	    hide() {
	      const width = this.getWidth();
	      this._disableOverFlow();
	      // give padding to element to balance the hidden scrollbar width
	      this._setElementAttributes(this._element, PROPERTY_PADDING, calculatedValue => calculatedValue + width);
	      // trick: We adjust positive paddingRight and negative marginRight to sticky-top elements to keep showing fullwidth
	      this._setElementAttributes(SELECTOR_FIXED_CONTENT, PROPERTY_PADDING, calculatedValue => calculatedValue + width);
	      this._setElementAttributes(SELECTOR_STICKY_CONTENT, PROPERTY_MARGIN, calculatedValue => calculatedValue - width);
	    }
	    reset() {
	      this._resetElementAttributes(this._element, 'overflow');
	      this._resetElementAttributes(this._element, PROPERTY_PADDING);
	      this._resetElementAttributes(SELECTOR_FIXED_CONTENT, PROPERTY_PADDING);
	      this._resetElementAttributes(SELECTOR_STICKY_CONTENT, PROPERTY_MARGIN);
	    }
	    isOverflowing() {
	      return this.getWidth() > 0;
	    }

	    // Private
	    _disableOverFlow() {
	      this._saveInitialAttribute(this._element, 'overflow');
	      this._element.style.overflow = 'hidden';
	    }
	    _setElementAttributes(selector, styleProperty, callback) {
	      const scrollbarWidth = this.getWidth();
	      const manipulationCallBack = element => {
	        if (element !== this._element && window.innerWidth > element.clientWidth + scrollbarWidth) {
	          return;
	        }
	        this._saveInitialAttribute(element, styleProperty);
	        const calculatedValue = window.getComputedStyle(element).getPropertyValue(styleProperty);
	        element.style.setProperty(styleProperty, `${callback(Number.parseFloat(calculatedValue))}px`);
	      };
	      this._applyManipulationCallback(selector, manipulationCallBack);
	    }
	    _saveInitialAttribute(element, styleProperty) {
	      const actualValue = element.style.getPropertyValue(styleProperty);
	      if (actualValue) {
	        Manipulator.setDataAttribute(element, styleProperty, actualValue);
	      }
	    }
	    _resetElementAttributes(selector, styleProperty) {
	      const manipulationCallBack = element => {
	        const value = Manipulator.getDataAttribute(element, styleProperty);
	        // We only want to remove the property if the value is `null`; the value can also be zero
	        if (value === null) {
	          element.style.removeProperty(styleProperty);
	          return;
	        }
	        Manipulator.removeDataAttribute(element, styleProperty);
	        element.style.setProperty(styleProperty, value);
	      };
	      this._applyManipulationCallback(selector, manipulationCallBack);
	    }
	    _applyManipulationCallback(selector, callBack) {
	      if (index_js.isElement(selector)) {
	        callBack(selector);
	        return;
	      }
	      for (const sel of SelectorEngine.find(selector, this._element)) {
	        callBack(sel);
	      }
	    }
	  }

	  return ScrollBarHelper;

	}));

	}(scrollbar));

	/*!
	  * Bootstrap modal.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, selectorEngine.exports, backdrop.exports, componentFunctions.exports, focustrap.exports, util.exports, scrollbar.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, SelectorEngine, Backdrop, componentFunctions_js, FocusTrap, index_js, ScrollBarHelper) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap modal.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'modal';
	  const DATA_KEY = 'bs.modal';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const DATA_API_KEY = '.data-api';
	  const ESCAPE_KEY = 'Escape';
	  const EVENT_HIDE = `hide${EVENT_KEY}`;
	  const EVENT_HIDE_PREVENTED = `hidePrevented${EVENT_KEY}`;
	  const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
	  const EVENT_SHOW = `show${EVENT_KEY}`;
	  const EVENT_SHOWN = `shown${EVENT_KEY}`;
	  const EVENT_RESIZE = `resize${EVENT_KEY}`;
	  const EVENT_CLICK_DISMISS = `click.dismiss${EVENT_KEY}`;
	  const EVENT_MOUSEDOWN_DISMISS = `mousedown.dismiss${EVENT_KEY}`;
	  const EVENT_KEYDOWN_DISMISS = `keydown.dismiss${EVENT_KEY}`;
	  const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;
	  const CLASS_NAME_OPEN = 'modal-open';
	  const CLASS_NAME_FADE = 'fade';
	  const CLASS_NAME_SHOW = 'show';
	  const CLASS_NAME_STATIC = 'modal-static';
	  const OPEN_SELECTOR = '.modal.show';
	  const SELECTOR_DIALOG = '.modal-dialog';
	  const SELECTOR_MODAL_BODY = '.modal-body';
	  const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="modal"]';
	  const Default = {
	    backdrop: true,
	    focus: true,
	    keyboard: true
	  };
	  const DefaultType = {
	    backdrop: '(boolean|string)',
	    focus: 'boolean',
	    keyboard: 'boolean'
	  };

	  /**
	   * Class definition
	   */

	  class Modal extends BaseComponent {
	    constructor(element, config) {
	      super(element, config);
	      this._dialog = SelectorEngine.findOne(SELECTOR_DIALOG, this._element);
	      this._backdrop = this._initializeBackDrop();
	      this._focustrap = this._initializeFocusTrap();
	      this._isShown = false;
	      this._isTransitioning = false;
	      this._scrollBar = new ScrollBarHelper();
	      this._addEventListeners();
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    toggle(relatedTarget) {
	      return this._isShown ? this.hide() : this.show(relatedTarget);
	    }
	    show(relatedTarget) {
	      if (this._isShown || this._isTransitioning) {
	        return;
	      }
	      const showEvent = EventHandler.trigger(this._element, EVENT_SHOW, {
	        relatedTarget
	      });
	      if (showEvent.defaultPrevented) {
	        return;
	      }
	      this._isShown = true;
	      this._isTransitioning = true;
	      this._scrollBar.hide();
	      document.body.classList.add(CLASS_NAME_OPEN);
	      this._adjustDialog();
	      this._backdrop.show(() => this._showElement(relatedTarget));
	    }
	    hide() {
	      if (!this._isShown || this._isTransitioning) {
	        return;
	      }
	      const hideEvent = EventHandler.trigger(this._element, EVENT_HIDE);
	      if (hideEvent.defaultPrevented) {
	        return;
	      }
	      this._isShown = false;
	      this._isTransitioning = true;
	      this._focustrap.deactivate();
	      this._element.classList.remove(CLASS_NAME_SHOW);
	      this._queueCallback(() => this._hideModal(), this._element, this._isAnimated());
	    }
	    dispose() {
	      EventHandler.off(window, EVENT_KEY);
	      EventHandler.off(this._dialog, EVENT_KEY);
	      this._backdrop.dispose();
	      this._focustrap.deactivate();
	      super.dispose();
	    }
	    handleUpdate() {
	      this._adjustDialog();
	    }

	    // Private
	    _initializeBackDrop() {
	      return new Backdrop({
	        isVisible: Boolean(this._config.backdrop),
	        // 'static' option will be translated to true, and booleans will keep their value,
	        isAnimated: this._isAnimated()
	      });
	    }
	    _initializeFocusTrap() {
	      return new FocusTrap({
	        trapElement: this._element
	      });
	    }
	    _showElement(relatedTarget) {
	      // try to append dynamic modal
	      if (!document.body.contains(this._element)) {
	        document.body.append(this._element);
	      }
	      this._element.style.display = 'block';
	      this._element.removeAttribute('aria-hidden');
	      this._element.setAttribute('aria-modal', true);
	      this._element.setAttribute('role', 'dialog');
	      this._element.scrollTop = 0;
	      const modalBody = SelectorEngine.findOne(SELECTOR_MODAL_BODY, this._dialog);
	      if (modalBody) {
	        modalBody.scrollTop = 0;
	      }
	      index_js.reflow(this._element);
	      this._element.classList.add(CLASS_NAME_SHOW);
	      const transitionComplete = () => {
	        if (this._config.focus) {
	          this._focustrap.activate();
	        }
	        this._isTransitioning = false;
	        EventHandler.trigger(this._element, EVENT_SHOWN, {
	          relatedTarget
	        });
	      };
	      this._queueCallback(transitionComplete, this._dialog, this._isAnimated());
	    }
	    _addEventListeners() {
	      EventHandler.on(this._element, EVENT_KEYDOWN_DISMISS, event => {
	        if (event.key !== ESCAPE_KEY) {
	          return;
	        }
	        if (this._config.keyboard) {
	          this.hide();
	          return;
	        }
	        this._triggerBackdropTransition();
	      });
	      EventHandler.on(window, EVENT_RESIZE, () => {
	        if (this._isShown && !this._isTransitioning) {
	          this._adjustDialog();
	        }
	      });
	      EventHandler.on(this._element, EVENT_MOUSEDOWN_DISMISS, event => {
	        // a bad trick to segregate clicks that may start inside dialog but end outside, and avoid listen to scrollbar clicks
	        EventHandler.one(this._element, EVENT_CLICK_DISMISS, event2 => {
	          if (this._element !== event.target || this._element !== event2.target) {
	            return;
	          }
	          if (this._config.backdrop === 'static') {
	            this._triggerBackdropTransition();
	            return;
	          }
	          if (this._config.backdrop) {
	            this.hide();
	          }
	        });
	      });
	    }
	    _hideModal() {
	      this._element.style.display = 'none';
	      this._element.setAttribute('aria-hidden', true);
	      this._element.removeAttribute('aria-modal');
	      this._element.removeAttribute('role');
	      this._isTransitioning = false;
	      this._backdrop.hide(() => {
	        document.body.classList.remove(CLASS_NAME_OPEN);
	        this._resetAdjustments();
	        this._scrollBar.reset();
	        EventHandler.trigger(this._element, EVENT_HIDDEN);
	      });
	    }
	    _isAnimated() {
	      return this._element.classList.contains(CLASS_NAME_FADE);
	    }
	    _triggerBackdropTransition() {
	      const hideEvent = EventHandler.trigger(this._element, EVENT_HIDE_PREVENTED);
	      if (hideEvent.defaultPrevented) {
	        return;
	      }
	      const isModalOverflowing = this._element.scrollHeight > document.documentElement.clientHeight;
	      const initialOverflowY = this._element.style.overflowY;
	      // return if the following background transition hasn't yet completed
	      if (initialOverflowY === 'hidden' || this._element.classList.contains(CLASS_NAME_STATIC)) {
	        return;
	      }
	      if (!isModalOverflowing) {
	        this._element.style.overflowY = 'hidden';
	      }
	      this._element.classList.add(CLASS_NAME_STATIC);
	      this._queueCallback(() => {
	        this._element.classList.remove(CLASS_NAME_STATIC);
	        this._queueCallback(() => {
	          this._element.style.overflowY = initialOverflowY;
	        }, this._dialog);
	      }, this._dialog);
	      this._element.focus();
	    }

	    /**
	     * The following methods are used to handle overflowing modals
	     */

	    _adjustDialog() {
	      const isModalOverflowing = this._element.scrollHeight > document.documentElement.clientHeight;
	      const scrollbarWidth = this._scrollBar.getWidth();
	      const isBodyOverflowing = scrollbarWidth > 0;
	      if (isBodyOverflowing && !isModalOverflowing) {
	        const property = index_js.isRTL() ? 'paddingLeft' : 'paddingRight';
	        this._element.style[property] = `${scrollbarWidth}px`;
	      }
	      if (!isBodyOverflowing && isModalOverflowing) {
	        const property = index_js.isRTL() ? 'paddingRight' : 'paddingLeft';
	        this._element.style[property] = `${scrollbarWidth}px`;
	      }
	    }
	    _resetAdjustments() {
	      this._element.style.paddingLeft = '';
	      this._element.style.paddingRight = '';
	    }

	    // Static
	    static jQueryInterface(config, relatedTarget) {
	      return this.each(function () {
	        const data = Modal.getOrCreateInstance(this, config);
	        if (typeof config !== 'string') {
	          return;
	        }
	        if (typeof data[config] === 'undefined') {
	          throw new TypeError(`No method named "${config}"`);
	        }
	        data[config](relatedTarget);
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function (event) {
	    const target = SelectorEngine.getElementFromSelector(this);
	    if (['A', 'AREA'].includes(this.tagName)) {
	      event.preventDefault();
	    }
	    EventHandler.one(target, EVENT_SHOW, showEvent => {
	      if (showEvent.defaultPrevented) {
	        // only register focus restorer if modal will actually get shown
	        return;
	      }
	      EventHandler.one(target, EVENT_HIDDEN, () => {
	        if (index_js.isVisible(this)) {
	          this.focus();
	        }
	      });
	    });

	    // avoid conflict when clicking modal toggler while another one is open
	    const alreadyOpen = SelectorEngine.findOne(OPEN_SELECTOR);
	    if (alreadyOpen) {
	      Modal.getInstance(alreadyOpen).hide();
	    }
	    const data = Modal.getOrCreateInstance(target);
	    data.toggle(this);
	  });
	  componentFunctions_js.enableDismissTrigger(Modal);

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Modal);

	  return Modal;

	}));

	}(modal$1));

	var modal = modal$1.exports;

	var offcanvas$1 = {exports: {}};

	/*!
	  * Bootstrap offcanvas.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, selectorEngine.exports, backdrop.exports, componentFunctions.exports, focustrap.exports, util.exports, scrollbar.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, SelectorEngine, Backdrop, componentFunctions_js, FocusTrap, index_js, ScrollBarHelper) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap offcanvas.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'offcanvas';
	  const DATA_KEY = 'bs.offcanvas';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const DATA_API_KEY = '.data-api';
	  const EVENT_LOAD_DATA_API = `load${EVENT_KEY}${DATA_API_KEY}`;
	  const ESCAPE_KEY = 'Escape';
	  const CLASS_NAME_SHOW = 'show';
	  const CLASS_NAME_SHOWING = 'showing';
	  const CLASS_NAME_HIDING = 'hiding';
	  const CLASS_NAME_BACKDROP = 'offcanvas-backdrop';
	  const OPEN_SELECTOR = '.offcanvas.show';
	  const EVENT_SHOW = `show${EVENT_KEY}`;
	  const EVENT_SHOWN = `shown${EVENT_KEY}`;
	  const EVENT_HIDE = `hide${EVENT_KEY}`;
	  const EVENT_HIDE_PREVENTED = `hidePrevented${EVENT_KEY}`;
	  const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
	  const EVENT_RESIZE = `resize${EVENT_KEY}`;
	  const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;
	  const EVENT_KEYDOWN_DISMISS = `keydown.dismiss${EVENT_KEY}`;
	  const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="offcanvas"]';
	  const Default = {
	    backdrop: true,
	    keyboard: true,
	    scroll: false
	  };
	  const DefaultType = {
	    backdrop: '(boolean|string)',
	    keyboard: 'boolean',
	    scroll: 'boolean'
	  };

	  /**
	   * Class definition
	   */

	  class Offcanvas extends BaseComponent {
	    constructor(element, config) {
	      super(element, config);
	      this._isShown = false;
	      this._backdrop = this._initializeBackDrop();
	      this._focustrap = this._initializeFocusTrap();
	      this._addEventListeners();
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    toggle(relatedTarget) {
	      return this._isShown ? this.hide() : this.show(relatedTarget);
	    }
	    show(relatedTarget) {
	      if (this._isShown) {
	        return;
	      }
	      const showEvent = EventHandler.trigger(this._element, EVENT_SHOW, {
	        relatedTarget
	      });
	      if (showEvent.defaultPrevented) {
	        return;
	      }
	      this._isShown = true;
	      this._backdrop.show();
	      if (!this._config.scroll) {
	        new ScrollBarHelper().hide();
	      }
	      this._element.setAttribute('aria-modal', true);
	      this._element.setAttribute('role', 'dialog');
	      this._element.classList.add(CLASS_NAME_SHOWING);
	      const completeCallBack = () => {
	        if (!this._config.scroll || this._config.backdrop) {
	          this._focustrap.activate();
	        }
	        this._element.classList.add(CLASS_NAME_SHOW);
	        this._element.classList.remove(CLASS_NAME_SHOWING);
	        EventHandler.trigger(this._element, EVENT_SHOWN, {
	          relatedTarget
	        });
	      };
	      this._queueCallback(completeCallBack, this._element, true);
	    }
	    hide() {
	      if (!this._isShown) {
	        return;
	      }
	      const hideEvent = EventHandler.trigger(this._element, EVENT_HIDE);
	      if (hideEvent.defaultPrevented) {
	        return;
	      }
	      this._focustrap.deactivate();
	      this._element.blur();
	      this._isShown = false;
	      this._element.classList.add(CLASS_NAME_HIDING);
	      this._backdrop.hide();
	      const completeCallback = () => {
	        this._element.classList.remove(CLASS_NAME_SHOW, CLASS_NAME_HIDING);
	        this._element.removeAttribute('aria-modal');
	        this._element.removeAttribute('role');
	        if (!this._config.scroll) {
	          new ScrollBarHelper().reset();
	        }
	        EventHandler.trigger(this._element, EVENT_HIDDEN);
	      };
	      this._queueCallback(completeCallback, this._element, true);
	    }
	    dispose() {
	      this._backdrop.dispose();
	      this._focustrap.deactivate();
	      super.dispose();
	    }

	    // Private
	    _initializeBackDrop() {
	      const clickCallback = () => {
	        if (this._config.backdrop === 'static') {
	          EventHandler.trigger(this._element, EVENT_HIDE_PREVENTED);
	          return;
	        }
	        this.hide();
	      };

	      // 'static' option will be translated to true, and booleans will keep their value
	      const isVisible = Boolean(this._config.backdrop);
	      return new Backdrop({
	        className: CLASS_NAME_BACKDROP,
	        isVisible,
	        isAnimated: true,
	        rootElement: this._element.parentNode,
	        clickCallback: isVisible ? clickCallback : null
	      });
	    }
	    _initializeFocusTrap() {
	      return new FocusTrap({
	        trapElement: this._element
	      });
	    }
	    _addEventListeners() {
	      EventHandler.on(this._element, EVENT_KEYDOWN_DISMISS, event => {
	        if (event.key !== ESCAPE_KEY) {
	          return;
	        }
	        if (this._config.keyboard) {
	          this.hide();
	          return;
	        }
	        EventHandler.trigger(this._element, EVENT_HIDE_PREVENTED);
	      });
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Offcanvas.getOrCreateInstance(this, config);
	        if (typeof config !== 'string') {
	          return;
	        }
	        if (data[config] === undefined || config.startsWith('_') || config === 'constructor') {
	          throw new TypeError(`No method named "${config}"`);
	        }
	        data[config](this);
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function (event) {
	    const target = SelectorEngine.getElementFromSelector(this);
	    if (['A', 'AREA'].includes(this.tagName)) {
	      event.preventDefault();
	    }
	    if (index_js.isDisabled(this)) {
	      return;
	    }
	    EventHandler.one(target, EVENT_HIDDEN, () => {
	      // focus on trigger when it is closed
	      if (index_js.isVisible(this)) {
	        this.focus();
	      }
	    });

	    // avoid conflict when clicking a toggler of an offcanvas, while another is open
	    const alreadyOpen = SelectorEngine.findOne(OPEN_SELECTOR);
	    if (alreadyOpen && alreadyOpen !== target) {
	      Offcanvas.getInstance(alreadyOpen).hide();
	    }
	    const data = Offcanvas.getOrCreateInstance(target);
	    data.toggle(this);
	  });
	  EventHandler.on(window, EVENT_LOAD_DATA_API, () => {
	    for (const selector of SelectorEngine.find(OPEN_SELECTOR)) {
	      Offcanvas.getOrCreateInstance(selector).show();
	    }
	  });
	  EventHandler.on(window, EVENT_RESIZE, () => {
	    for (const element of SelectorEngine.find('[aria-modal][class*=show][class*=offcanvas-]')) {
	      if (getComputedStyle(element).position !== 'fixed') {
	        Offcanvas.getOrCreateInstance(element).hide();
	      }
	    }
	  });
	  componentFunctions_js.enableDismissTrigger(Offcanvas);

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Offcanvas);

	  return Offcanvas;

	}));

	}(offcanvas$1));

	var offcanvas = offcanvas$1.exports;

	var popover$1 = {exports: {}};

	var tooltip$1 = {exports: {}};

	var sanitizer = {exports: {}};

	/*!
	  * Bootstrap sanitizer.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  factory(exports) ;
	})(commonjsGlobal$1, (function (exports) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/sanitizer.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */

	  // js-docs-start allow-list
	  const ARIA_ATTRIBUTE_PATTERN = /^aria-[\w-]*$/i;
	  const DefaultAllowlist = {
	    // Global attributes allowed on any supplied element below.
	    '*': ['class', 'dir', 'id', 'lang', 'role', ARIA_ATTRIBUTE_PATTERN],
	    a: ['target', 'href', 'title', 'rel'],
	    area: [],
	    b: [],
	    br: [],
	    col: [],
	    code: [],
	    dd: [],
	    div: [],
	    dl: [],
	    dt: [],
	    em: [],
	    hr: [],
	    h1: [],
	    h2: [],
	    h3: [],
	    h4: [],
	    h5: [],
	    h6: [],
	    i: [],
	    img: ['src', 'srcset', 'alt', 'title', 'width', 'height'],
	    li: [],
	    ol: [],
	    p: [],
	    pre: [],
	    s: [],
	    small: [],
	    span: [],
	    sub: [],
	    sup: [],
	    strong: [],
	    u: [],
	    ul: []
	  };
	  // js-docs-end allow-list

	  const uriAttributes = new Set(['background', 'cite', 'href', 'itemtype', 'longdesc', 'poster', 'src', 'xlink:href']);

	  /**
	   * A pattern that recognizes URLs that are safe wrt. XSS in URL navigation
	   * contexts.
	   *
	   * Shout-out to Angular https://github.com/angular/angular/blob/15.2.8/packages/core/src/sanitization/url_sanitizer.ts#L38
	   */
	  const SAFE_URL_PATTERN = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:/?#]*(?:[/?#]|$))/i;
	  const allowedAttribute = (attribute, allowedAttributeList) => {
	    const attributeName = attribute.nodeName.toLowerCase();
	    if (allowedAttributeList.includes(attributeName)) {
	      if (uriAttributes.has(attributeName)) {
	        return Boolean(SAFE_URL_PATTERN.test(attribute.nodeValue));
	      }
	      return true;
	    }

	    // Check if a regular expression validates the attribute.
	    return allowedAttributeList.filter(attributeRegex => attributeRegex instanceof RegExp).some(regex => regex.test(attributeName));
	  };
	  function sanitizeHtml(unsafeHtml, allowList, sanitizeFunction) {
	    if (!unsafeHtml.length) {
	      return unsafeHtml;
	    }
	    if (sanitizeFunction && typeof sanitizeFunction === 'function') {
	      return sanitizeFunction(unsafeHtml);
	    }
	    const domParser = new window.DOMParser();
	    const createdDocument = domParser.parseFromString(unsafeHtml, 'text/html');
	    const elements = [].concat(...createdDocument.body.querySelectorAll('*'));
	    for (const element of elements) {
	      const elementName = element.nodeName.toLowerCase();
	      if (!Object.keys(allowList).includes(elementName)) {
	        element.remove();
	        continue;
	      }
	      const attributeList = [].concat(...element.attributes);
	      const allowedAttributes = [].concat(allowList['*'] || [], allowList[elementName] || []);
	      for (const attribute of attributeList) {
	        if (!allowedAttribute(attribute, allowedAttributes)) {
	          element.removeAttribute(attribute.nodeName);
	        }
	      }
	    }
	    return createdDocument.body.innerHTML;
	  }

	  exports.DefaultAllowlist = DefaultAllowlist;
	  exports.sanitizeHtml = sanitizeHtml;

	  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

	}));

	}(sanitizer, sanitizer.exports));

	var templateFactory = {exports: {}};

	/*!
	  * Bootstrap template-factory.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(selectorEngine.exports, config$1.exports, sanitizer.exports, util.exports) ;
	})(commonjsGlobal$1, (function (SelectorEngine, Config, sanitizer_js, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap util/template-factory.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'TemplateFactory';
	  const Default = {
	    allowList: sanitizer_js.DefaultAllowlist,
	    content: {},
	    // { selector : text ,  selector2 : text2 , }
	    extraClass: '',
	    html: false,
	    sanitize: true,
	    sanitizeFn: null,
	    template: '<div></div>'
	  };
	  const DefaultType = {
	    allowList: 'object',
	    content: 'object',
	    extraClass: '(string|function)',
	    html: 'boolean',
	    sanitize: 'boolean',
	    sanitizeFn: '(null|function)',
	    template: 'string'
	  };
	  const DefaultContentType = {
	    entry: '(string|element|function|null)',
	    selector: '(string|element)'
	  };

	  /**
	   * Class definition
	   */

	  class TemplateFactory extends Config {
	    constructor(config) {
	      super();
	      this._config = this._getConfig(config);
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    getContent() {
	      return Object.values(this._config.content).map(config => this._resolvePossibleFunction(config)).filter(Boolean);
	    }
	    hasContent() {
	      return this.getContent().length > 0;
	    }
	    changeContent(content) {
	      this._checkContent(content);
	      this._config.content = {
	        ...this._config.content,
	        ...content
	      };
	      return this;
	    }
	    toHtml() {
	      const templateWrapper = document.createElement('div');
	      templateWrapper.innerHTML = this._maybeSanitize(this._config.template);
	      for (const [selector, text] of Object.entries(this._config.content)) {
	        this._setContent(templateWrapper, text, selector);
	      }
	      const template = templateWrapper.children[0];
	      const extraClass = this._resolvePossibleFunction(this._config.extraClass);
	      if (extraClass) {
	        template.classList.add(...extraClass.split(' '));
	      }
	      return template;
	    }

	    // Private
	    _typeCheckConfig(config) {
	      super._typeCheckConfig(config);
	      this._checkContent(config.content);
	    }
	    _checkContent(arg) {
	      for (const [selector, content] of Object.entries(arg)) {
	        super._typeCheckConfig({
	          selector,
	          entry: content
	        }, DefaultContentType);
	      }
	    }
	    _setContent(template, content, selector) {
	      const templateElement = SelectorEngine.findOne(selector, template);
	      if (!templateElement) {
	        return;
	      }
	      content = this._resolvePossibleFunction(content);
	      if (!content) {
	        templateElement.remove();
	        return;
	      }
	      if (index_js.isElement(content)) {
	        this._putElementInTemplate(index_js.getElement(content), templateElement);
	        return;
	      }
	      if (this._config.html) {
	        templateElement.innerHTML = this._maybeSanitize(content);
	        return;
	      }
	      templateElement.textContent = content;
	    }
	    _maybeSanitize(arg) {
	      return this._config.sanitize ? sanitizer_js.sanitizeHtml(arg, this._config.allowList, this._config.sanitizeFn) : arg;
	    }
	    _resolvePossibleFunction(arg) {
	      return index_js.execute(arg, [undefined, this]);
	    }
	    _putElementInTemplate(element, templateElement) {
	      if (this._config.html) {
	        templateElement.innerHTML = '';
	        templateElement.append(element);
	        return;
	      }
	      templateElement.textContent = element.textContent;
	    }
	  }

	  return TemplateFactory;

	}));

	}(templateFactory));

	/*!
	  * Bootstrap tooltip.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(require$$0, baseComponent.exports, eventHandler.exports, manipulator.exports, util.exports, sanitizer.exports, templateFactory.exports) ;
	})(commonjsGlobal$1, (function (Popper, BaseComponent, EventHandler, Manipulator, index_js, sanitizer_js, TemplateFactory) {
	  function _interopNamespaceDefault(e) {
	    const n = Object.create(null, { [Symbol.toStringTag]: { value: 'Module' } });
	    if (e) {
	      for (const k in e) {
	        if (k !== 'default') {
	          const d = Object.getOwnPropertyDescriptor(e, k);
	          Object.defineProperty(n, k, d.get ? d : {
	            enumerable: true,
	            get: () => e[k]
	          });
	        }
	      }
	    }
	    n.default = e;
	    return Object.freeze(n);
	  }

	  const Popper__namespace = /*#__PURE__*/_interopNamespaceDefault(Popper);

	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap tooltip.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'tooltip';
	  const DISALLOWED_ATTRIBUTES = new Set(['sanitize', 'allowList', 'sanitizeFn']);
	  const CLASS_NAME_FADE = 'fade';
	  const CLASS_NAME_MODAL = 'modal';
	  const CLASS_NAME_SHOW = 'show';
	  const SELECTOR_TOOLTIP_INNER = '.tooltip-inner';
	  const SELECTOR_MODAL = `.${CLASS_NAME_MODAL}`;
	  const EVENT_MODAL_HIDE = 'hide.bs.modal';
	  const TRIGGER_HOVER = 'hover';
	  const TRIGGER_FOCUS = 'focus';
	  const TRIGGER_CLICK = 'click';
	  const TRIGGER_MANUAL = 'manual';
	  const EVENT_HIDE = 'hide';
	  const EVENT_HIDDEN = 'hidden';
	  const EVENT_SHOW = 'show';
	  const EVENT_SHOWN = 'shown';
	  const EVENT_INSERTED = 'inserted';
	  const EVENT_CLICK = 'click';
	  const EVENT_FOCUSIN = 'focusin';
	  const EVENT_FOCUSOUT = 'focusout';
	  const EVENT_MOUSEENTER = 'mouseenter';
	  const EVENT_MOUSELEAVE = 'mouseleave';
	  const AttachmentMap = {
	    AUTO: 'auto',
	    TOP: 'top',
	    RIGHT: index_js.isRTL() ? 'left' : 'right',
	    BOTTOM: 'bottom',
	    LEFT: index_js.isRTL() ? 'right' : 'left'
	  };
	  const Default = {
	    allowList: sanitizer_js.DefaultAllowlist,
	    animation: true,
	    boundary: 'clippingParents',
	    container: false,
	    customClass: '',
	    delay: 0,
	    fallbackPlacements: ['top', 'right', 'bottom', 'left'],
	    html: false,
	    offset: [0, 6],
	    placement: 'top',
	    popperConfig: null,
	    sanitize: true,
	    sanitizeFn: null,
	    selector: false,
	    template: '<div class="tooltip" role="tooltip">' + '<div class="tooltip-arrow"></div>' + '<div class="tooltip-inner"></div>' + '</div>',
	    title: '',
	    trigger: 'hover focus'
	  };
	  const DefaultType = {
	    allowList: 'object',
	    animation: 'boolean',
	    boundary: '(string|element)',
	    container: '(string|element|boolean)',
	    customClass: '(string|function)',
	    delay: '(number|object)',
	    fallbackPlacements: 'array',
	    html: 'boolean',
	    offset: '(array|string|function)',
	    placement: '(string|function)',
	    popperConfig: '(null|object|function)',
	    sanitize: 'boolean',
	    sanitizeFn: '(null|function)',
	    selector: '(string|boolean)',
	    template: 'string',
	    title: '(string|element|function)',
	    trigger: 'string'
	  };

	  /**
	   * Class definition
	   */

	  class Tooltip extends BaseComponent {
	    constructor(element, config) {
	      if (typeof Popper__namespace === 'undefined') {
	        throw new TypeError('Bootstrap\'s tooltips require Popper (https://popper.js.org/docs/v2/)');
	      }
	      super(element, config);

	      // Private
	      this._isEnabled = true;
	      this._timeout = 0;
	      this._isHovered = null;
	      this._activeTrigger = {};
	      this._popper = null;
	      this._templateFactory = null;
	      this._newContent = null;

	      // Protected
	      this.tip = null;
	      this._setListeners();
	      if (!this._config.selector) {
	        this._fixTitle();
	      }
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    enable() {
	      this._isEnabled = true;
	    }
	    disable() {
	      this._isEnabled = false;
	    }
	    toggleEnabled() {
	      this._isEnabled = !this._isEnabled;
	    }
	    toggle() {
	      if (!this._isEnabled) {
	        return;
	      }
	      if (this._isShown()) {
	        this._leave();
	        return;
	      }
	      this._enter();
	    }
	    dispose() {
	      clearTimeout(this._timeout);
	      EventHandler.off(this._element.closest(SELECTOR_MODAL), EVENT_MODAL_HIDE, this._hideModalHandler);
	      if (this._element.getAttribute('data-bs-original-title')) {
	        this._element.setAttribute('title', this._element.getAttribute('data-bs-original-title'));
	      }
	      this._disposePopper();
	      super.dispose();
	    }
	    show() {
	      if (this._element.style.display === 'none') {
	        throw new Error('Please use show on visible elements');
	      }
	      if (!(this._isWithContent() && this._isEnabled)) {
	        return;
	      }
	      const showEvent = EventHandler.trigger(this._element, this.constructor.eventName(EVENT_SHOW));
	      const shadowRoot = index_js.findShadowRoot(this._element);
	      const isInTheDom = (shadowRoot || this._element.ownerDocument.documentElement).contains(this._element);
	      if (showEvent.defaultPrevented || !isInTheDom) {
	        return;
	      }

	      // TODO: v6 remove this or make it optional
	      this._disposePopper();
	      const tip = this._getTipElement();
	      this._element.setAttribute('aria-describedby', tip.getAttribute('id'));
	      const {
	        container
	      } = this._config;
	      if (!this._element.ownerDocument.documentElement.contains(this.tip)) {
	        container.append(tip);
	        EventHandler.trigger(this._element, this.constructor.eventName(EVENT_INSERTED));
	      }
	      this._popper = this._createPopper(tip);
	      tip.classList.add(CLASS_NAME_SHOW);

	      // If this is a touch-enabled device we add extra
	      // empty mouseover listeners to the body's immediate children;
	      // only needed because of broken event delegation on iOS
	      // https://www.quirksmode.org/blog/archives/2014/02/mouse_event_bub.html
	      if ('ontouchstart' in document.documentElement) {
	        for (const element of [].concat(...document.body.children)) {
	          EventHandler.on(element, 'mouseover', index_js.noop);
	        }
	      }
	      const complete = () => {
	        EventHandler.trigger(this._element, this.constructor.eventName(EVENT_SHOWN));
	        if (this._isHovered === false) {
	          this._leave();
	        }
	        this._isHovered = false;
	      };
	      this._queueCallback(complete, this.tip, this._isAnimated());
	    }
	    hide() {
	      if (!this._isShown()) {
	        return;
	      }
	      const hideEvent = EventHandler.trigger(this._element, this.constructor.eventName(EVENT_HIDE));
	      if (hideEvent.defaultPrevented) {
	        return;
	      }
	      const tip = this._getTipElement();
	      tip.classList.remove(CLASS_NAME_SHOW);

	      // If this is a touch-enabled device we remove the extra
	      // empty mouseover listeners we added for iOS support
	      if ('ontouchstart' in document.documentElement) {
	        for (const element of [].concat(...document.body.children)) {
	          EventHandler.off(element, 'mouseover', index_js.noop);
	        }
	      }
	      this._activeTrigger[TRIGGER_CLICK] = false;
	      this._activeTrigger[TRIGGER_FOCUS] = false;
	      this._activeTrigger[TRIGGER_HOVER] = false;
	      this._isHovered = null; // it is a trick to support manual triggering

	      const complete = () => {
	        if (this._isWithActiveTrigger()) {
	          return;
	        }
	        if (!this._isHovered) {
	          this._disposePopper();
	        }
	        this._element.removeAttribute('aria-describedby');
	        EventHandler.trigger(this._element, this.constructor.eventName(EVENT_HIDDEN));
	      };
	      this._queueCallback(complete, this.tip, this._isAnimated());
	    }
	    update() {
	      if (this._popper) {
	        this._popper.update();
	      }
	    }

	    // Protected
	    _isWithContent() {
	      return Boolean(this._getTitle());
	    }
	    _getTipElement() {
	      if (!this.tip) {
	        this.tip = this._createTipElement(this._newContent || this._getContentForTemplate());
	      }
	      return this.tip;
	    }
	    _createTipElement(content) {
	      const tip = this._getTemplateFactory(content).toHtml();

	      // TODO: remove this check in v6
	      if (!tip) {
	        return null;
	      }
	      tip.classList.remove(CLASS_NAME_FADE, CLASS_NAME_SHOW);
	      // TODO: v6 the following can be achieved with CSS only
	      tip.classList.add(`bs-${this.constructor.NAME}-auto`);
	      const tipId = index_js.getUID(this.constructor.NAME).toString();
	      tip.setAttribute('id', tipId);
	      if (this._isAnimated()) {
	        tip.classList.add(CLASS_NAME_FADE);
	      }
	      return tip;
	    }
	    setContent(content) {
	      this._newContent = content;
	      if (this._isShown()) {
	        this._disposePopper();
	        this.show();
	      }
	    }
	    _getTemplateFactory(content) {
	      if (this._templateFactory) {
	        this._templateFactory.changeContent(content);
	      } else {
	        this._templateFactory = new TemplateFactory({
	          ...this._config,
	          // the `content` var has to be after `this._config`
	          // to override config.content in case of popover
	          content,
	          extraClass: this._resolvePossibleFunction(this._config.customClass)
	        });
	      }
	      return this._templateFactory;
	    }
	    _getContentForTemplate() {
	      return {
	        [SELECTOR_TOOLTIP_INNER]: this._getTitle()
	      };
	    }
	    _getTitle() {
	      return this._resolvePossibleFunction(this._config.title) || this._element.getAttribute('data-bs-original-title');
	    }

	    // Private
	    _initializeOnDelegatedTarget(event) {
	      return this.constructor.getOrCreateInstance(event.delegateTarget, this._getDelegateConfig());
	    }
	    _isAnimated() {
	      return this._config.animation || this.tip && this.tip.classList.contains(CLASS_NAME_FADE);
	    }
	    _isShown() {
	      return this.tip && this.tip.classList.contains(CLASS_NAME_SHOW);
	    }
	    _createPopper(tip) {
	      const placement = index_js.execute(this._config.placement, [this, tip, this._element]);
	      const attachment = AttachmentMap[placement.toUpperCase()];
	      return Popper__namespace.createPopper(this._element, tip, this._getPopperConfig(attachment));
	    }
	    _getOffset() {
	      const {
	        offset
	      } = this._config;
	      if (typeof offset === 'string') {
	        return offset.split(',').map(value => Number.parseInt(value, 10));
	      }
	      if (typeof offset === 'function') {
	        return popperData => offset(popperData, this._element);
	      }
	      return offset;
	    }
	    _resolvePossibleFunction(arg) {
	      return index_js.execute(arg, [this._element, this._element]);
	    }
	    _getPopperConfig(attachment) {
	      const defaultBsPopperConfig = {
	        placement: attachment,
	        modifiers: [{
	          name: 'flip',
	          options: {
	            fallbackPlacements: this._config.fallbackPlacements
	          }
	        }, {
	          name: 'offset',
	          options: {
	            offset: this._getOffset()
	          }
	        }, {
	          name: 'preventOverflow',
	          options: {
	            boundary: this._config.boundary
	          }
	        }, {
	          name: 'arrow',
	          options: {
	            element: `.${this.constructor.NAME}-arrow`
	          }
	        }, {
	          name: 'preSetPlacement',
	          enabled: true,
	          phase: 'beforeMain',
	          fn: data => {
	            // Pre-set Popper's placement attribute in order to read the arrow sizes properly.
	            // Otherwise, Popper mixes up the width and height dimensions since the initial arrow style is for top placement
	            this._getTipElement().setAttribute('data-popper-placement', data.state.placement);
	          }
	        }]
	      };
	      return {
	        ...defaultBsPopperConfig,
	        ...index_js.execute(this._config.popperConfig, [undefined, defaultBsPopperConfig])
	      };
	    }
	    _setListeners() {
	      const triggers = this._config.trigger.split(' ');
	      for (const trigger of triggers) {
	        if (trigger === 'click') {
	          EventHandler.on(this._element, this.constructor.eventName(EVENT_CLICK), this._config.selector, event => {
	            const context = this._initializeOnDelegatedTarget(event);
	            context._activeTrigger[TRIGGER_CLICK] = !(context._isShown() && context._activeTrigger[TRIGGER_CLICK]);
	            context.toggle();
	          });
	        } else if (trigger !== TRIGGER_MANUAL) {
	          const eventIn = trigger === TRIGGER_HOVER ? this.constructor.eventName(EVENT_MOUSEENTER) : this.constructor.eventName(EVENT_FOCUSIN);
	          const eventOut = trigger === TRIGGER_HOVER ? this.constructor.eventName(EVENT_MOUSELEAVE) : this.constructor.eventName(EVENT_FOCUSOUT);
	          EventHandler.on(this._element, eventIn, this._config.selector, event => {
	            const context = this._initializeOnDelegatedTarget(event);
	            context._activeTrigger[event.type === 'focusin' ? TRIGGER_FOCUS : TRIGGER_HOVER] = true;
	            context._enter();
	          });
	          EventHandler.on(this._element, eventOut, this._config.selector, event => {
	            const context = this._initializeOnDelegatedTarget(event);
	            context._activeTrigger[event.type === 'focusout' ? TRIGGER_FOCUS : TRIGGER_HOVER] = context._element.contains(event.relatedTarget);
	            context._leave();
	          });
	        }
	      }
	      this._hideModalHandler = () => {
	        if (this._element) {
	          this.hide();
	        }
	      };
	      EventHandler.on(this._element.closest(SELECTOR_MODAL), EVENT_MODAL_HIDE, this._hideModalHandler);
	    }
	    _fixTitle() {
	      const title = this._element.getAttribute('title');
	      if (!title) {
	        return;
	      }
	      if (!this._element.getAttribute('aria-label') && !this._element.textContent.trim()) {
	        this._element.setAttribute('aria-label', title);
	      }
	      this._element.setAttribute('data-bs-original-title', title); // DO NOT USE IT. Is only for backwards compatibility
	      this._element.removeAttribute('title');
	    }
	    _enter() {
	      if (this._isShown() || this._isHovered) {
	        this._isHovered = true;
	        return;
	      }
	      this._isHovered = true;
	      this._setTimeout(() => {
	        if (this._isHovered) {
	          this.show();
	        }
	      }, this._config.delay.show);
	    }
	    _leave() {
	      if (this._isWithActiveTrigger()) {
	        return;
	      }
	      this._isHovered = false;
	      this._setTimeout(() => {
	        if (!this._isHovered) {
	          this.hide();
	        }
	      }, this._config.delay.hide);
	    }
	    _setTimeout(handler, timeout) {
	      clearTimeout(this._timeout);
	      this._timeout = setTimeout(handler, timeout);
	    }
	    _isWithActiveTrigger() {
	      return Object.values(this._activeTrigger).includes(true);
	    }
	    _getConfig(config) {
	      const dataAttributes = Manipulator.getDataAttributes(this._element);
	      for (const dataAttribute of Object.keys(dataAttributes)) {
	        if (DISALLOWED_ATTRIBUTES.has(dataAttribute)) {
	          delete dataAttributes[dataAttribute];
	        }
	      }
	      config = {
	        ...dataAttributes,
	        ...(typeof config === 'object' && config ? config : {})
	      };
	      config = this._mergeConfigObj(config);
	      config = this._configAfterMerge(config);
	      this._typeCheckConfig(config);
	      return config;
	    }
	    _configAfterMerge(config) {
	      config.container = config.container === false ? document.body : index_js.getElement(config.container);
	      if (typeof config.delay === 'number') {
	        config.delay = {
	          show: config.delay,
	          hide: config.delay
	        };
	      }
	      if (typeof config.title === 'number') {
	        config.title = config.title.toString();
	      }
	      if (typeof config.content === 'number') {
	        config.content = config.content.toString();
	      }
	      return config;
	    }
	    _getDelegateConfig() {
	      const config = {};
	      for (const [key, value] of Object.entries(this._config)) {
	        if (this.constructor.Default[key] !== value) {
	          config[key] = value;
	        }
	      }
	      config.selector = false;
	      config.trigger = 'manual';

	      // In the future can be replaced with:
	      // const keysWithDifferentValues = Object.entries(this._config).filter(entry => this.constructor.Default[entry[0]] !== this._config[entry[0]])
	      // `Object.fromEntries(keysWithDifferentValues)`
	      return config;
	    }
	    _disposePopper() {
	      if (this._popper) {
	        this._popper.destroy();
	        this._popper = null;
	      }
	      if (this.tip) {
	        this.tip.remove();
	        this.tip = null;
	      }
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Tooltip.getOrCreateInstance(this, config);
	        if (typeof config !== 'string') {
	          return;
	        }
	        if (typeof data[config] === 'undefined') {
	          throw new TypeError(`No method named "${config}"`);
	        }
	        data[config]();
	      });
	    }
	  }

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Tooltip);

	  return Tooltip;

	}));

	}(tooltip$1));

	var tooltip = tooltip$1.exports;

	/*!
	  * Bootstrap popover.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(tooltip$1.exports, util.exports) ;
	})(commonjsGlobal$1, (function (Tooltip, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap popover.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'popover';
	  const SELECTOR_TITLE = '.popover-header';
	  const SELECTOR_CONTENT = '.popover-body';
	  const Default = {
	    ...Tooltip.Default,
	    content: '',
	    offset: [0, 8],
	    placement: 'right',
	    template: '<div class="popover" role="tooltip">' + '<div class="popover-arrow"></div>' + '<h3 class="popover-header"></h3>' + '<div class="popover-body"></div>' + '</div>',
	    trigger: 'click'
	  };
	  const DefaultType = {
	    ...Tooltip.DefaultType,
	    content: '(null|string|element|function)'
	  };

	  /**
	   * Class definition
	   */

	  class Popover extends Tooltip {
	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Overrides
	    _isWithContent() {
	      return this._getTitle() || this._getContent();
	    }

	    // Private
	    _getContentForTemplate() {
	      return {
	        [SELECTOR_TITLE]: this._getTitle(),
	        [SELECTOR_CONTENT]: this._getContent()
	      };
	    }
	    _getContent() {
	      return this._resolvePossibleFunction(this._config.content);
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Popover.getOrCreateInstance(this, config);
	        if (typeof config !== 'string') {
	          return;
	        }
	        if (typeof data[config] === 'undefined') {
	          throw new TypeError(`No method named "${config}"`);
	        }
	        data[config]();
	      });
	    }
	  }

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Popover);

	  return Popover;

	}));

	}(popover$1));

	var popover = popover$1.exports;

	var scrollspy$1 = {exports: {}};

	/*!
	  * Bootstrap scrollspy.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, selectorEngine.exports, util.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, SelectorEngine, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap scrollspy.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'scrollspy';
	  const DATA_KEY = 'bs.scrollspy';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const DATA_API_KEY = '.data-api';
	  const EVENT_ACTIVATE = `activate${EVENT_KEY}`;
	  const EVENT_CLICK = `click${EVENT_KEY}`;
	  const EVENT_LOAD_DATA_API = `load${EVENT_KEY}${DATA_API_KEY}`;
	  const CLASS_NAME_DROPDOWN_ITEM = 'dropdown-item';
	  const CLASS_NAME_ACTIVE = 'active';
	  const SELECTOR_DATA_SPY = '[data-bs-spy="scroll"]';
	  const SELECTOR_TARGET_LINKS = '[href]';
	  const SELECTOR_NAV_LIST_GROUP = '.nav, .list-group';
	  const SELECTOR_NAV_LINKS = '.nav-link';
	  const SELECTOR_NAV_ITEMS = '.nav-item';
	  const SELECTOR_LIST_ITEMS = '.list-group-item';
	  const SELECTOR_LINK_ITEMS = `${SELECTOR_NAV_LINKS}, ${SELECTOR_NAV_ITEMS} > ${SELECTOR_NAV_LINKS}, ${SELECTOR_LIST_ITEMS}`;
	  const SELECTOR_DROPDOWN = '.dropdown';
	  const SELECTOR_DROPDOWN_TOGGLE = '.dropdown-toggle';
	  const Default = {
	    offset: null,
	    // TODO: v6 @deprecated, keep it for backwards compatibility reasons
	    rootMargin: '0px 0px -25%',
	    smoothScroll: false,
	    target: null,
	    threshold: [0.1, 0.5, 1]
	  };
	  const DefaultType = {
	    offset: '(number|null)',
	    // TODO v6 @deprecated, keep it for backwards compatibility reasons
	    rootMargin: 'string',
	    smoothScroll: 'boolean',
	    target: 'element',
	    threshold: 'array'
	  };

	  /**
	   * Class definition
	   */

	  class ScrollSpy extends BaseComponent {
	    constructor(element, config) {
	      super(element, config);

	      // this._element is the observablesContainer and config.target the menu links wrapper
	      this._targetLinks = new Map();
	      this._observableSections = new Map();
	      this._rootElement = getComputedStyle(this._element).overflowY === 'visible' ? null : this._element;
	      this._activeTarget = null;
	      this._observer = null;
	      this._previousScrollData = {
	        visibleEntryTop: 0,
	        parentScrollTop: 0
	      };
	      this.refresh(); // initialize
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    refresh() {
	      this._initializeTargetsAndObservables();
	      this._maybeEnableSmoothScroll();
	      if (this._observer) {
	        this._observer.disconnect();
	      } else {
	        this._observer = this._getNewObserver();
	      }
	      for (const section of this._observableSections.values()) {
	        this._observer.observe(section);
	      }
	    }
	    dispose() {
	      this._observer.disconnect();
	      super.dispose();
	    }

	    // Private
	    _configAfterMerge(config) {
	      // TODO: on v6 target should be given explicitly & remove the {target: 'ss-target'} case
	      config.target = index_js.getElement(config.target) || document.body;

	      // TODO: v6 Only for backwards compatibility reasons. Use rootMargin only
	      config.rootMargin = config.offset ? `${config.offset}px 0px -30%` : config.rootMargin;
	      if (typeof config.threshold === 'string') {
	        config.threshold = config.threshold.split(',').map(value => Number.parseFloat(value));
	      }
	      return config;
	    }
	    _maybeEnableSmoothScroll() {
	      if (!this._config.smoothScroll) {
	        return;
	      }

	      // unregister any previous listeners
	      EventHandler.off(this._config.target, EVENT_CLICK);
	      EventHandler.on(this._config.target, EVENT_CLICK, SELECTOR_TARGET_LINKS, event => {
	        const observableSection = this._observableSections.get(event.target.hash);
	        if (observableSection) {
	          event.preventDefault();
	          const root = this._rootElement || window;
	          const height = observableSection.offsetTop - this._element.offsetTop;
	          if (root.scrollTo) {
	            root.scrollTo({
	              top: height,
	              behavior: 'smooth'
	            });
	            return;
	          }

	          // Chrome 60 doesn't support `scrollTo`
	          root.scrollTop = height;
	        }
	      });
	    }
	    _getNewObserver() {
	      const options = {
	        root: this._rootElement,
	        threshold: this._config.threshold,
	        rootMargin: this._config.rootMargin
	      };
	      return new IntersectionObserver(entries => this._observerCallback(entries), options);
	    }

	    // The logic of selection
	    _observerCallback(entries) {
	      const targetElement = entry => this._targetLinks.get(`#${entry.target.id}`);
	      const activate = entry => {
	        this._previousScrollData.visibleEntryTop = entry.target.offsetTop;
	        this._process(targetElement(entry));
	      };
	      const parentScrollTop = (this._rootElement || document.documentElement).scrollTop;
	      const userScrollsDown = parentScrollTop >= this._previousScrollData.parentScrollTop;
	      this._previousScrollData.parentScrollTop = parentScrollTop;
	      for (const entry of entries) {
	        if (!entry.isIntersecting) {
	          this._activeTarget = null;
	          this._clearActiveClass(targetElement(entry));
	          continue;
	        }
	        const entryIsLowerThanPrevious = entry.target.offsetTop >= this._previousScrollData.visibleEntryTop;
	        // if we are scrolling down, pick the bigger offsetTop
	        if (userScrollsDown && entryIsLowerThanPrevious) {
	          activate(entry);
	          // if parent isn't scrolled, let's keep the first visible item, breaking the iteration
	          if (!parentScrollTop) {
	            return;
	          }
	          continue;
	        }

	        // if we are scrolling up, pick the smallest offsetTop
	        if (!userScrollsDown && !entryIsLowerThanPrevious) {
	          activate(entry);
	        }
	      }
	    }
	    _initializeTargetsAndObservables() {
	      this._targetLinks = new Map();
	      this._observableSections = new Map();
	      const targetLinks = SelectorEngine.find(SELECTOR_TARGET_LINKS, this._config.target);
	      for (const anchor of targetLinks) {
	        // ensure that the anchor has an id and is not disabled
	        if (!anchor.hash || index_js.isDisabled(anchor)) {
	          continue;
	        }
	        const observableSection = SelectorEngine.findOne(decodeURI(anchor.hash), this._element);

	        // ensure that the observableSection exists & is visible
	        if (index_js.isVisible(observableSection)) {
	          this._targetLinks.set(decodeURI(anchor.hash), anchor);
	          this._observableSections.set(anchor.hash, observableSection);
	        }
	      }
	    }
	    _process(target) {
	      if (this._activeTarget === target) {
	        return;
	      }
	      this._clearActiveClass(this._config.target);
	      this._activeTarget = target;
	      target.classList.add(CLASS_NAME_ACTIVE);
	      this._activateParents(target);
	      EventHandler.trigger(this._element, EVENT_ACTIVATE, {
	        relatedTarget: target
	      });
	    }
	    _activateParents(target) {
	      // Activate dropdown parents
	      if (target.classList.contains(CLASS_NAME_DROPDOWN_ITEM)) {
	        SelectorEngine.findOne(SELECTOR_DROPDOWN_TOGGLE, target.closest(SELECTOR_DROPDOWN)).classList.add(CLASS_NAME_ACTIVE);
	        return;
	      }
	      for (const listGroup of SelectorEngine.parents(target, SELECTOR_NAV_LIST_GROUP)) {
	        // Set triggered links parents as active
	        // With both <ul> and <nav> markup a parent is the previous sibling of any nav ancestor
	        for (const item of SelectorEngine.prev(listGroup, SELECTOR_LINK_ITEMS)) {
	          item.classList.add(CLASS_NAME_ACTIVE);
	        }
	      }
	    }
	    _clearActiveClass(parent) {
	      parent.classList.remove(CLASS_NAME_ACTIVE);
	      const activeNodes = SelectorEngine.find(`${SELECTOR_TARGET_LINKS}.${CLASS_NAME_ACTIVE}`, parent);
	      for (const node of activeNodes) {
	        node.classList.remove(CLASS_NAME_ACTIVE);
	      }
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = ScrollSpy.getOrCreateInstance(this, config);
	        if (typeof config !== 'string') {
	          return;
	        }
	        if (data[config] === undefined || config.startsWith('_') || config === 'constructor') {
	          throw new TypeError(`No method named "${config}"`);
	        }
	        data[config]();
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  EventHandler.on(window, EVENT_LOAD_DATA_API, () => {
	    for (const spy of SelectorEngine.find(SELECTOR_DATA_SPY)) {
	      ScrollSpy.getOrCreateInstance(spy);
	    }
	  });

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(ScrollSpy);

	  return ScrollSpy;

	}));

	}(scrollspy$1));

	var scrollspy = scrollspy$1.exports;

	var tab$1 = {exports: {}};

	/*!
	  * Bootstrap tab.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, selectorEngine.exports, util.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, SelectorEngine, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap tab.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'tab';
	  const DATA_KEY = 'bs.tab';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const EVENT_HIDE = `hide${EVENT_KEY}`;
	  const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
	  const EVENT_SHOW = `show${EVENT_KEY}`;
	  const EVENT_SHOWN = `shown${EVENT_KEY}`;
	  const EVENT_CLICK_DATA_API = `click${EVENT_KEY}`;
	  const EVENT_KEYDOWN = `keydown${EVENT_KEY}`;
	  const EVENT_LOAD_DATA_API = `load${EVENT_KEY}`;
	  const ARROW_LEFT_KEY = 'ArrowLeft';
	  const ARROW_RIGHT_KEY = 'ArrowRight';
	  const ARROW_UP_KEY = 'ArrowUp';
	  const ARROW_DOWN_KEY = 'ArrowDown';
	  const HOME_KEY = 'Home';
	  const END_KEY = 'End';
	  const CLASS_NAME_ACTIVE = 'active';
	  const CLASS_NAME_FADE = 'fade';
	  const CLASS_NAME_SHOW = 'show';
	  const CLASS_DROPDOWN = 'dropdown';
	  const SELECTOR_DROPDOWN_TOGGLE = '.dropdown-toggle';
	  const SELECTOR_DROPDOWN_MENU = '.dropdown-menu';
	  const NOT_SELECTOR_DROPDOWN_TOGGLE = `:not(${SELECTOR_DROPDOWN_TOGGLE})`;
	  const SELECTOR_TAB_PANEL = '.list-group, .nav, [role="tablist"]';
	  const SELECTOR_OUTER = '.nav-item, .list-group-item';
	  const SELECTOR_INNER = `.nav-link${NOT_SELECTOR_DROPDOWN_TOGGLE}, .list-group-item${NOT_SELECTOR_DROPDOWN_TOGGLE}, [role="tab"]${NOT_SELECTOR_DROPDOWN_TOGGLE}`;
	  const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="tab"], [data-bs-toggle="pill"], [data-bs-toggle="list"]'; // TODO: could only be `tab` in v6
	  const SELECTOR_INNER_ELEM = `${SELECTOR_INNER}, ${SELECTOR_DATA_TOGGLE}`;
	  const SELECTOR_DATA_TOGGLE_ACTIVE = `.${CLASS_NAME_ACTIVE}[data-bs-toggle="tab"], .${CLASS_NAME_ACTIVE}[data-bs-toggle="pill"], .${CLASS_NAME_ACTIVE}[data-bs-toggle="list"]`;

	  /**
	   * Class definition
	   */

	  class Tab extends BaseComponent {
	    constructor(element) {
	      super(element);
	      this._parent = this._element.closest(SELECTOR_TAB_PANEL);
	      if (!this._parent) {
	        return;
	        // TODO: should throw exception in v6
	        // throw new TypeError(`${element.outerHTML} has not a valid parent ${SELECTOR_INNER_ELEM}`)
	      }

	      // Set up initial aria attributes
	      this._setInitialAttributes(this._parent, this._getChildren());
	      EventHandler.on(this._element, EVENT_KEYDOWN, event => this._keydown(event));
	    }

	    // Getters
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    show() {
	      // Shows this elem and deactivate the active sibling if exists
	      const innerElem = this._element;
	      if (this._elemIsActive(innerElem)) {
	        return;
	      }

	      // Search for active tab on same parent to deactivate it
	      const active = this._getActiveElem();
	      const hideEvent = active ? EventHandler.trigger(active, EVENT_HIDE, {
	        relatedTarget: innerElem
	      }) : null;
	      const showEvent = EventHandler.trigger(innerElem, EVENT_SHOW, {
	        relatedTarget: active
	      });
	      if (showEvent.defaultPrevented || hideEvent && hideEvent.defaultPrevented) {
	        return;
	      }
	      this._deactivate(active, innerElem);
	      this._activate(innerElem, active);
	    }

	    // Private
	    _activate(element, relatedElem) {
	      if (!element) {
	        return;
	      }
	      element.classList.add(CLASS_NAME_ACTIVE);
	      this._activate(SelectorEngine.getElementFromSelector(element)); // Search and activate/show the proper section

	      const complete = () => {
	        if (element.getAttribute('role') !== 'tab') {
	          element.classList.add(CLASS_NAME_SHOW);
	          return;
	        }
	        element.removeAttribute('tabindex');
	        element.setAttribute('aria-selected', true);
	        this._toggleDropDown(element, true);
	        EventHandler.trigger(element, EVENT_SHOWN, {
	          relatedTarget: relatedElem
	        });
	      };
	      this._queueCallback(complete, element, element.classList.contains(CLASS_NAME_FADE));
	    }
	    _deactivate(element, relatedElem) {
	      if (!element) {
	        return;
	      }
	      element.classList.remove(CLASS_NAME_ACTIVE);
	      element.blur();
	      this._deactivate(SelectorEngine.getElementFromSelector(element)); // Search and deactivate the shown section too

	      const complete = () => {
	        if (element.getAttribute('role') !== 'tab') {
	          element.classList.remove(CLASS_NAME_SHOW);
	          return;
	        }
	        element.setAttribute('aria-selected', false);
	        element.setAttribute('tabindex', '-1');
	        this._toggleDropDown(element, false);
	        EventHandler.trigger(element, EVENT_HIDDEN, {
	          relatedTarget: relatedElem
	        });
	      };
	      this._queueCallback(complete, element, element.classList.contains(CLASS_NAME_FADE));
	    }
	    _keydown(event) {
	      if (![ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY, HOME_KEY, END_KEY].includes(event.key)) {
	        return;
	      }
	      event.stopPropagation(); // stopPropagation/preventDefault both added to support up/down keys without scrolling the page
	      event.preventDefault();
	      const children = this._getChildren().filter(element => !index_js.isDisabled(element));
	      let nextActiveElement;
	      if ([HOME_KEY, END_KEY].includes(event.key)) {
	        nextActiveElement = children[event.key === HOME_KEY ? 0 : children.length - 1];
	      } else {
	        const isNext = [ARROW_RIGHT_KEY, ARROW_DOWN_KEY].includes(event.key);
	        nextActiveElement = index_js.getNextActiveElement(children, event.target, isNext, true);
	      }
	      if (nextActiveElement) {
	        nextActiveElement.focus({
	          preventScroll: true
	        });
	        Tab.getOrCreateInstance(nextActiveElement).show();
	      }
	    }
	    _getChildren() {
	      // collection of inner elements
	      return SelectorEngine.find(SELECTOR_INNER_ELEM, this._parent);
	    }
	    _getActiveElem() {
	      return this._getChildren().find(child => this._elemIsActive(child)) || null;
	    }
	    _setInitialAttributes(parent, children) {
	      this._setAttributeIfNotExists(parent, 'role', 'tablist');
	      for (const child of children) {
	        this._setInitialAttributesOnChild(child);
	      }
	    }
	    _setInitialAttributesOnChild(child) {
	      child = this._getInnerElement(child);
	      const isActive = this._elemIsActive(child);
	      const outerElem = this._getOuterElement(child);
	      child.setAttribute('aria-selected', isActive);
	      if (outerElem !== child) {
	        this._setAttributeIfNotExists(outerElem, 'role', 'presentation');
	      }
	      if (!isActive) {
	        child.setAttribute('tabindex', '-1');
	      }
	      this._setAttributeIfNotExists(child, 'role', 'tab');

	      // set attributes to the related panel too
	      this._setInitialAttributesOnTargetPanel(child);
	    }
	    _setInitialAttributesOnTargetPanel(child) {
	      const target = SelectorEngine.getElementFromSelector(child);
	      if (!target) {
	        return;
	      }
	      this._setAttributeIfNotExists(target, 'role', 'tabpanel');
	      if (child.id) {
	        this._setAttributeIfNotExists(target, 'aria-labelledby', `${child.id}`);
	      }
	    }
	    _toggleDropDown(element, open) {
	      const outerElem = this._getOuterElement(element);
	      if (!outerElem.classList.contains(CLASS_DROPDOWN)) {
	        return;
	      }
	      const toggle = (selector, className) => {
	        const element = SelectorEngine.findOne(selector, outerElem);
	        if (element) {
	          element.classList.toggle(className, open);
	        }
	      };
	      toggle(SELECTOR_DROPDOWN_TOGGLE, CLASS_NAME_ACTIVE);
	      toggle(SELECTOR_DROPDOWN_MENU, CLASS_NAME_SHOW);
	      outerElem.setAttribute('aria-expanded', open);
	    }
	    _setAttributeIfNotExists(element, attribute, value) {
	      if (!element.hasAttribute(attribute)) {
	        element.setAttribute(attribute, value);
	      }
	    }
	    _elemIsActive(elem) {
	      return elem.classList.contains(CLASS_NAME_ACTIVE);
	    }

	    // Try to get the inner element (usually the .nav-link)
	    _getInnerElement(elem) {
	      return elem.matches(SELECTOR_INNER_ELEM) ? elem : SelectorEngine.findOne(SELECTOR_INNER_ELEM, elem);
	    }

	    // Try to get the outer element (usually the .nav-item)
	    _getOuterElement(elem) {
	      return elem.closest(SELECTOR_OUTER) || elem;
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Tab.getOrCreateInstance(this);
	        if (typeof config !== 'string') {
	          return;
	        }
	        if (data[config] === undefined || config.startsWith('_') || config === 'constructor') {
	          throw new TypeError(`No method named "${config}"`);
	        }
	        data[config]();
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function (event) {
	    if (['A', 'AREA'].includes(this.tagName)) {
	      event.preventDefault();
	    }
	    if (index_js.isDisabled(this)) {
	      return;
	    }
	    Tab.getOrCreateInstance(this).show();
	  });

	  /**
	   * Initialize on focus
	   */
	  EventHandler.on(window, EVENT_LOAD_DATA_API, () => {
	    for (const element of SelectorEngine.find(SELECTOR_DATA_TOGGLE_ACTIVE)) {
	      Tab.getOrCreateInstance(element);
	    }
	  });
	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Tab);

	  return Tab;

	}));

	}(tab$1));

	var tab = tab$1.exports;

	var toast$1 = {exports: {}};

	/*!
	  * Bootstrap toast.js v5.3.8 (https://getbootstrap.com/)
	  * Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
	  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	  */

	(function (module, exports) {
	(function (global, factory) {
	  module.exports = factory(baseComponent.exports, eventHandler.exports, componentFunctions.exports, util.exports) ;
	})(commonjsGlobal$1, (function (BaseComponent, EventHandler, componentFunctions_js, index_js) {
	  /**
	   * --------------------------------------------------------------------------
	   * Bootstrap toast.js
	   * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
	   * --------------------------------------------------------------------------
	   */


	  /**
	   * Constants
	   */

	  const NAME = 'toast';
	  const DATA_KEY = 'bs.toast';
	  const EVENT_KEY = `.${DATA_KEY}`;
	  const EVENT_MOUSEOVER = `mouseover${EVENT_KEY}`;
	  const EVENT_MOUSEOUT = `mouseout${EVENT_KEY}`;
	  const EVENT_FOCUSIN = `focusin${EVENT_KEY}`;
	  const EVENT_FOCUSOUT = `focusout${EVENT_KEY}`;
	  const EVENT_HIDE = `hide${EVENT_KEY}`;
	  const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
	  const EVENT_SHOW = `show${EVENT_KEY}`;
	  const EVENT_SHOWN = `shown${EVENT_KEY}`;
	  const CLASS_NAME_FADE = 'fade';
	  const CLASS_NAME_HIDE = 'hide'; // @deprecated - kept here only for backwards compatibility
	  const CLASS_NAME_SHOW = 'show';
	  const CLASS_NAME_SHOWING = 'showing';
	  const DefaultType = {
	    animation: 'boolean',
	    autohide: 'boolean',
	    delay: 'number'
	  };
	  const Default = {
	    animation: true,
	    autohide: true,
	    delay: 5000
	  };

	  /**
	   * Class definition
	   */

	  class Toast extends BaseComponent {
	    constructor(element, config) {
	      super(element, config);
	      this._timeout = null;
	      this._hasMouseInteraction = false;
	      this._hasKeyboardInteraction = false;
	      this._setListeners();
	    }

	    // Getters
	    static get Default() {
	      return Default;
	    }
	    static get DefaultType() {
	      return DefaultType;
	    }
	    static get NAME() {
	      return NAME;
	    }

	    // Public
	    show() {
	      const showEvent = EventHandler.trigger(this._element, EVENT_SHOW);
	      if (showEvent.defaultPrevented) {
	        return;
	      }
	      this._clearTimeout();
	      if (this._config.animation) {
	        this._element.classList.add(CLASS_NAME_FADE);
	      }
	      const complete = () => {
	        this._element.classList.remove(CLASS_NAME_SHOWING);
	        EventHandler.trigger(this._element, EVENT_SHOWN);
	        this._maybeScheduleHide();
	      };
	      this._element.classList.remove(CLASS_NAME_HIDE); // @deprecated
	      index_js.reflow(this._element);
	      this._element.classList.add(CLASS_NAME_SHOW, CLASS_NAME_SHOWING);
	      this._queueCallback(complete, this._element, this._config.animation);
	    }
	    hide() {
	      if (!this.isShown()) {
	        return;
	      }
	      const hideEvent = EventHandler.trigger(this._element, EVENT_HIDE);
	      if (hideEvent.defaultPrevented) {
	        return;
	      }
	      const complete = () => {
	        this._element.classList.add(CLASS_NAME_HIDE); // @deprecated
	        this._element.classList.remove(CLASS_NAME_SHOWING, CLASS_NAME_SHOW);
	        EventHandler.trigger(this._element, EVENT_HIDDEN);
	      };
	      this._element.classList.add(CLASS_NAME_SHOWING);
	      this._queueCallback(complete, this._element, this._config.animation);
	    }
	    dispose() {
	      this._clearTimeout();
	      if (this.isShown()) {
	        this._element.classList.remove(CLASS_NAME_SHOW);
	      }
	      super.dispose();
	    }
	    isShown() {
	      return this._element.classList.contains(CLASS_NAME_SHOW);
	    }

	    // Private
	    _maybeScheduleHide() {
	      if (!this._config.autohide) {
	        return;
	      }
	      if (this._hasMouseInteraction || this._hasKeyboardInteraction) {
	        return;
	      }
	      this._timeout = setTimeout(() => {
	        this.hide();
	      }, this._config.delay);
	    }
	    _onInteraction(event, isInteracting) {
	      switch (event.type) {
	        case 'mouseover':
	        case 'mouseout':
	          {
	            this._hasMouseInteraction = isInteracting;
	            break;
	          }
	        case 'focusin':
	        case 'focusout':
	          {
	            this._hasKeyboardInteraction = isInteracting;
	            break;
	          }
	      }
	      if (isInteracting) {
	        this._clearTimeout();
	        return;
	      }
	      const nextElement = event.relatedTarget;
	      if (this._element === nextElement || this._element.contains(nextElement)) {
	        return;
	      }
	      this._maybeScheduleHide();
	    }
	    _setListeners() {
	      EventHandler.on(this._element, EVENT_MOUSEOVER, event => this._onInteraction(event, true));
	      EventHandler.on(this._element, EVENT_MOUSEOUT, event => this._onInteraction(event, false));
	      EventHandler.on(this._element, EVENT_FOCUSIN, event => this._onInteraction(event, true));
	      EventHandler.on(this._element, EVENT_FOCUSOUT, event => this._onInteraction(event, false));
	    }
	    _clearTimeout() {
	      clearTimeout(this._timeout);
	      this._timeout = null;
	    }

	    // Static
	    static jQueryInterface(config) {
	      return this.each(function () {
	        const data = Toast.getOrCreateInstance(this, config);
	        if (typeof config === 'string') {
	          if (typeof data[config] === 'undefined') {
	            throw new TypeError(`No method named "${config}"`);
	          }
	          data[config](this);
	        }
	      });
	    }
	  }

	  /**
	   * Data API implementation
	   */

	  componentFunctions_js.enableDismissTrigger(Toast);

	  /**
	   * jQuery
	   */

	  index_js.defineJQueryPlugin(Toast);

	  return Toast;

	}));

	}(toast$1));

	var toast = toast$1.exports;

	/**
	 * File skip-link-focus-fix.js.
	 *
	 * Helps with accessibility for keyboard only users.
	 *
	 * Learn more: https://git.io/vWdr2
	 */
	(function () {
	  var isWebkit = navigator.userAgent.toLowerCase().indexOf('webkit') > -1,
	    isOpera = navigator.userAgent.toLowerCase().indexOf('opera') > -1,
	    isIe = navigator.userAgent.toLowerCase().indexOf('msie') > -1;
	  if ((isWebkit || isOpera || isIe) && document.getElementById && window.addEventListener) {
	    window.addEventListener('hashchange', function () {
	      var id = location.hash.substring(1),
	        element;
	      if (!/^[A-z0-9_-]+$/.test(id)) {
	        return;
	      }
	      element = document.getElementById(id);
	      if (element) {
	        if (!/^(?:a|select|input|button|textarea)$/i.test(element.tagName)) {
	          element.tabIndex = -1;
	        }
	        element.focus();
	      }
	    }, false);
	  }
	})();

	const consoleHello = message => {
	  console.log(message);
	  //alert(message)
	};

	const cssElements = () => {
	  //consoleHello('cssElements loaded');

	  const setDocHeight = () => {
	    document.documentElement.style.setProperty('--vh', `${window.innerHeight / 100}px`);
	    document.documentElement.style.setProperty('--vw', `${window.innerWidth / 100}px`);
	    document.documentElement.style.setProperty('--scrollbar-width', `${window.innerWidth - document.documentElement.clientWidth}px`);
	  };
	  window.addEventListener('resize', setDocHeight());
	  window.addEventListener('orientationchange', setDocHeight());
	  (function ($) {
	    $(window).on('resize', function () {
	      setDocHeight();
	    });
	  })(jQuery);
	  setDocHeight();
	};

	const burgerEffects = () => {
	  //consoleHello('Burger menu effect');
	  (function ($) {
	    //Burger menu effect
	    $('.navbar-toggler.burger, .navbar-toggler.togglemenu').on("click", function () {
	      //remove display:none menu the first time burger is clicked
	      $(document.body).removeClass("hide-menu");
	      $(document.body).removeClass("show-search-menu");
	      $(document.body).removeClass("scrolled");
	      $(document.body).removeClass("scroll-up");
	      $(document.body).toggleClass("show-menu");
	      $(this).attr('aria-hidden', function (i, attr) {
	        return attr == 'true' ? 'false' : 'true';
	      });
	    });

	    //Contact section
	    $('.navbar-toggler.contact').on("click", function () {
	      $(document.body).toggleClass("show-contact-menu");
	      $(this).attr('aria-hidden', function (i, attr) {
	        return attr == 'true' ? 'false' : 'true';
	      });
	    });
	    $('.nav-link[data-contact]').on("click", function () {
	      $(document.body).removeClass("hide-contact-menu");
	      $(document.body).toggleClass("show-contact-menu");
	      $(this).attr('aria-hidden', function (i, attr) {
	        return attr == 'true' ? 'false' : 'true';
	      });
	    });

	    //Search section
	    // $('.navbar-toggler.search').on("click", function () {
	    //     consoleHello('show/hide search nav');
	    //     $(document.body).toggleClass("show-search-menu");
	    //     $(this).attr('aria-hidden', function (i, attr) {
	    //         return attr == 'true' ? 'false' : 'true'
	    //     });
	    // });
	    $('.navbar-toggler.closesearch').on("click", function () {
	      consoleHello('hide search nav, show menu');
	      $(document.body).removeClass("show-search-menu");
	      $(document.body).removeClass("show-menu");
	      $(this).attr('aria-hidden', function (i, attr) {
	        return attr == 'true' ? 'false' : 'true';
	      });
	    });
	    $('.navbar-button.btn-search').on("click", function () {
	      consoleHello('Search clicked');
	      $(document.body).removeClass("hide-search-menu");
	      $(document.body).toggleClass("show-search-menu");
	      $(this).attr('aria-hidden', function (i, attr) {
	        return attr == 'true' ? 'false' : 'true';
	      });
	    });
	  })(jQuery);
	};

	const menuEffects = () => {
	  //consoleHello('Menu effect loaded');
	  (function ($) {
	    function changeMenuBg(bgcolor) {
	      $('#mainMenuWrapper').removeClass(function (index, css) {
	        return (css.match(/\bbg\S+/g) || []).join(' '); // removes anything that starts with "bg"
	      }).addClass("bg-" + bgcolor);
	    }
	    function removeBgClass() {
	      $('#mainMenuWrapper').removeClass(function (index, css) {
	        return (css.match(/\bbg\S+/g) || []).join(' '); // removes anything that starts with "bg"
	      });
	    }
	    function changeBodyClass(itemkey) {
	      $('body').removeClass(function (index, css) {
	        return (css.match(/\bselected\-left\-menu\-\S+/g) || []).join(' '); // removes anything that starts with "selected-left-menu-"
	      }).addClass("selected-left-menu-" + itemkey);
	    }
	    function removeBodyClass() {
	      $('body').removeClass(function (index, css) {
	        return (css.match(/\bselected\-left\-menu\-\S+/g) || []).join(' '); // removes anything that starts with "selected-left-menu-"
	      });
	    }
	    let currentbgcolor = 'purple';
	    if ($('#mainMenuWrapper #main-menu li.active').length) {
	      currentbgcolor = $('#mainMenuWrapper #main-menu li.active .nav-link').data("color");
	      //console.log('changing color to '+currentbgcolor)
	      changeMenuBg(currentbgcolor);
	    }
	    $('#mainMenuWrapper .nav-link').on("mouseover", function () {
	      changeMenuBg($(this).data("color"));
	    });
	    $('#mainMenuWrapper .nav-link').on("mouseout", function () {
	      if (currentbgcolor) {
	        changeMenuBg(currentbgcolor);
	      } else {
	        removeBgClass();
	      }
	    });
	    $('.sidebar-block-back').on("mouseover", function () {
	      $('body').addClass("hide-block-back-background");
	    });
	    $('.sidebar-block-back').on("mouseout", function () {
	      $('body').removeClass("hide-block-back-background");
	    });

	    //Left menu (Expertise and Practise pages)
	    $('#leftMenu li a').on("mouseover", function () {
	      changeBodyClass($(this).data("menu"));
	    });
	    $('#leftMenu li a').on("mouseout", function () {
	      removeBodyClass();
	    });
	    $('#leftMenu li a').on('click', function (event) {
	      event.preventDefault();
	      if (typeof $($.attr(this, 'href')).offset() !== 'undefined') {
	        //scroll(0,0);
	        let cust_off = 0;
	        if (typeof $(this).data('offset') !== 'undefined') {
	          cust_off = $(this).data('offset');
	        }
	        console.log('scroll to ' + $.attr(this, 'href'));
	        console.log('scrolling ' + $($.attr(this, 'href')).offset().top);
	        $('html, body').animate({
	          scrollTop: $($.attr(this, 'href')).offset().top - cust_off + 'px'
	        }, 1000, 'swing');
	      }
	    });
	  })(jQuery);
	};

	const scrollEffects = () => {
	  //consoleHello('Scroll effects');

	  (function ($) {
	    let prevScrollpos = window.pageYOffset;
	    const displayWidth = $(window).width();
	    const displayHeight = $(window).height();

	    //Hide menu on scroll
	    $(window).on('scroll', function (event) {
	      let vscroll = $(document).scrollTop();
	      //let $navbarmenu = $("#main-nav");
	      let $navbarmenu = $("body");
	      //console.log(vscroll);

	      let scrollLimit = 100;
	      if (displayWidth > 767) {
	        scrollLimit = displayHeight;
	      }
	      if (vscroll >= scrollLimit) {
	        $navbarmenu.addClass("scrolled");
	      } else {
	        $navbarmenu.removeClass("scrolled");
	      }
	      let currentScrollPos = window.pageYOffset;
	      if (vscroll >= 1) {
	        if (prevScrollpos > currentScrollPos) {
	          //document.getElementById("navbar").style.top = "0";
	          $navbarmenu.addClass("scroll-up");
	          $navbarmenu.removeClass("scroll-down");
	        } else {
	          $navbarmenu.removeClass("scroll-up");
	          $navbarmenu.addClass("scroll-down");
	        }
	        prevScrollpos = currentScrollPos;
	      } else {
	        $navbarmenu.removeClass("scroll-up");
	        $navbarmenu.removeClass("scroll-down");
	      }
	    });

	    //if there is an anchor on the URL
	    if (window.location.hash) {
	      window.scrollTo(0, 0);
	      scroll(0, 0);
	      //console.log('hash in url -> scroll to hash');
	      $(window).on('load', function () {
	        // smooth scroll to the anchor id
	        setTimeout(function () {
	          console.log('scrolling');
	          $('html, body').animate({
	            scrollTop: $(window.location.hash).offset().top
	          }, 1000, 'swing');
	        }, 1000);
	      });
	    }
	    const queryString = window.location.search;
	    //console.log(queryString);
	    const urlParams = new URLSearchParams(queryString);
	    const scrollto = urlParams.get('scrollto');
	    //console.log(scrollto);
	    if (scrollto === 'careers') {
	      //We click three times becasue we need to wait until team list is fully loaded
	      setTimeout(function () {
	        console.log('scrolling to ' + scrollto);
	        $('#leftMenu li a[href="#careers"]').trigger("click");
	      }, 500);
	      setTimeout(function () {
	        console.log('scrolling to ' + scrollto);
	        $('#leftMenu li a[href="#careers"]').trigger("click");
	      }, 1500);
	      setTimeout(function () {
	        console.log('scrolling to ' + scrollto);
	        $('#leftMenu li a[href="#careers"]').trigger("click");
	      }, 2500);
	    }
	  })(jQuery);
	};

	/*
	* Modify DOM and CSS elements
	*/
	const changeContent = () => {
	  //consoleHello('change Content');
	  (function ($) {
	    if ($('.move-out-mobile').length) {
	      $('.move-out-mobile').each(function () {
	        const classString = $(this).attr('class');
	        const targetID = classString.match(/(\bmoveto\S+\b)/ig).toString().replace('moveto-', '');
	        //consoleHello('target: '+ targetID);

	        const posNumber = parseInt(classString.match(/(\bmovepos\S+\b)/ig).toString().replace('movepos-', '')) - 1;
	        //consoleHello('position: '+ posNumber);
	        const $newEle = $(this).clone().addClass('d-md-none');
	        $(this).addClass('d-none d-md-block');
	        let $parentEle = $('#' + targetID);
	        if ($(this).closest('.carousel-item').length) {
	          $parentEle = $(this).closest('.carousel-item').find('#' + targetID);
	        }

	        //consoleHello('$parentEle: ');
	        //consoleHello($parentEle.attr('id'));

	        if (posNumber < 0) {
	          $parentEle.prepend($newEle);
	        } else {
	          const $targetEle = $parentEle.find(' > *:nth("' + posNumber + '")');
	          //consoleHello('$targetEle: ');
	          //consoleHello($targetEle.attr('id'));

	          //$newEle.insertAfter('#'+targetID+' > *:nth("'+posNumber+'")');
	          $newEle.insertAfter($targetEle);
	        }
	      });
	    }
	  })(jQuery);
	};

	const getCookie = cname => {
	  //consoleHello('getCookie');
	  var name = cname + "=";
	  var decodedCookie = decodeURIComponent(document.cookie);
	  //console.log('decodedCookie ' + decodedCookie)
	  var ca = decodedCookie.split(';');
	  for (var i = 0; i < ca.length; i++) {
	    var c = ca[i];
	    while (c.charAt(0) == ' ') {
	      c = c.substring(1);
	    }
	    if (c.indexOf(name) == 0) {
	      return c.substring(name.length, c.length);
	    }
	  }
	  return null;
	};

	const splash = () => {
	  //consoleHello('Splash');
	  (function ($) {
	    /**
	     * 
	     * @param {object} $splash 
	     * @param {number} splashDuration 
	     */
	    function launchSplash($splash, splashDuration) {
	      //consoleHello('splashDuration ' + splashDuration)

	      $splash.removeClass('hide');
	      setTimeout(function () {
	        $(document.body).find('#page').css('opacity', '1');
	      }, splashDuration);
	      setTimeout(function () {
	        $splash.addClass('fadeOut');
	      }, splashDuration + 1000);
	      setTimeout(function () {
	        $splash.addClass('hide');
	      }, splashDuration + 2000);
	    }
	    if ($(document.body).find('.splash-page').length) {
	      const $splash = $(document.body).find('.splash-page');
	      const splashDuration = $splash.data('duration') ?? 10000;
	      var splashCookie = getCookie('splashshowed');
	      //var splashCookie = null;

	      var createCookie = false;
	      if (splashCookie === null) {
	        createCookie = true;
	      }
	      if (createCookie) {
	        var now = new Date();
	        var created = now.toUTCString();
	        var time = now.getTime();
	        var expireTime = time + 1000 * 3600 * 24 * 30; //One month
	        now.setTime(expireTime);
	        document.cookie = 'splashshowed=' + created + ';expires=' + now.toUTCString() + ';path=/;SameSite=Strict';
	        //console.log(document.cookie);  // 'Wed, 21 Apr 2021 17:42:22 GMT'

	        //console.log('show splash '+modalID);
	        launchSplash($splash, splashDuration);
	      } else {
	        //console.log('No splash'); 
	        $(document.body).find('#page').css('opacity', '1');
	        $splash.addClass('hide');
	      }
	    }
	  })(jQuery);
	};

	const modalEffects = () => {
	  //consoleHello('Modal effects');
	  (function ($) {
	    $('[data-inactivate-carousel]').on("click", function () {
	      let carousel_id = $(this).data('inactivate-carousel');
	      //consoleHello('inactivate ' + carousel_id);
	      $('#' + carousel_id).find('.carousel-item').removeClass('active');
	    });
	  })(jQuery);
	  const myModalEl = document.getElementById('modalMember');
	  if (myModalEl && typeof myModalEl !== 'undefined') {
	    myModalEl.addEventListener('show.bs.modal', event => {
	      //consoleHello('Modal opened');
	      changeContent();
	    });
	  }
	};

	/*!
	Waypoints - 4.0.1
	Copyright © 2011-2016 Caleb Troughton
	Licensed under the MIT license.
	https://github.com/imakewebthings/waypoints/blob/master/licenses.txt
	*/
	!function(){function t(o){if(!o)throw new Error("No options passed to Waypoint constructor");if(!o.element)throw new Error("No element option passed to Waypoint constructor");if(!o.handler)throw new Error("No handler option passed to Waypoint constructor");this.key="waypoint-"+e,this.options=t.Adapter.extend({},t.defaults,o),this.element=this.options.element,this.adapter=new t.Adapter(this.element),this.callback=o.handler,this.axis=this.options.horizontal?"horizontal":"vertical",this.enabled=this.options.enabled,this.triggerPoint=null,this.group=t.Group.findOrCreate({name:this.options.group,axis:this.axis}),this.context=t.Context.findOrCreateByElement(this.options.context),t.offsetAliases[this.options.offset]&&(this.options.offset=t.offsetAliases[this.options.offset]),this.group.add(this),this.context.add(this),i[this.key]=this,e+=1;}var e=0,i={};t.prototype.queueTrigger=function(t){this.group.queueTrigger(this,t);},t.prototype.trigger=function(t){this.enabled&&this.callback&&this.callback.apply(this,t);},t.prototype.destroy=function(){this.context.remove(this),this.group.remove(this),delete i[this.key];},t.prototype.disable=function(){return this.enabled=!1,this},t.prototype.enable=function(){return this.context.refresh(),this.enabled=!0,this},t.prototype.next=function(){return this.group.next(this)},t.prototype.previous=function(){return this.group.previous(this)},t.invokeAll=function(t){var e=[];for(var o in i)e.push(i[o]);for(var n=0,r=e.length;r>n;n++)e[n][t]();},t.destroyAll=function(){t.invokeAll("destroy");},t.disableAll=function(){t.invokeAll("disable");},t.enableAll=function(){t.Context.refreshAll();for(var e in i)i[e].enabled=!0;return this},t.refreshAll=function(){t.Context.refreshAll();},t.viewportHeight=function(){return window.innerHeight||document.documentElement.clientHeight},t.viewportWidth=function(){return document.documentElement.clientWidth},t.adapters=[],t.defaults={context:window,continuous:!0,enabled:!0,group:"default",horizontal:!1,offset:0},t.offsetAliases={"bottom-in-view":function(){return this.context.innerHeight()-this.adapter.outerHeight()},"right-in-view":function(){return this.context.innerWidth()-this.adapter.outerWidth()}},window.Waypoint=t;}(),function(){function t(t){window.setTimeout(t,1e3/60);}function e(t){this.element=t,this.Adapter=n.Adapter,this.adapter=new this.Adapter(t),this.key="waypoint-context-"+i,this.didScroll=!1,this.didResize=!1,this.oldScroll={x:this.adapter.scrollLeft(),y:this.adapter.scrollTop()},this.waypoints={vertical:{},horizontal:{}},t.waypointContextKey=this.key,o[t.waypointContextKey]=this,i+=1,n.windowContext||(n.windowContext=!0,n.windowContext=new e(window)),this.createThrottledScrollHandler(),this.createThrottledResizeHandler();}var i=0,o={},n=window.Waypoint,r=window.onload;e.prototype.add=function(t){var e=t.options.horizontal?"horizontal":"vertical";this.waypoints[e][t.key]=t,this.refresh();},e.prototype.checkEmpty=function(){var t=this.Adapter.isEmptyObject(this.waypoints.horizontal),e=this.Adapter.isEmptyObject(this.waypoints.vertical),i=this.element==this.element.window;t&&e&&!i&&(this.adapter.off(".waypoints"),delete o[this.key]);},e.prototype.createThrottledResizeHandler=function(){function t(){e.handleResize(),e.didResize=!1;}var e=this;this.adapter.on("resize.waypoints",function(){e.didResize||(e.didResize=!0,n.requestAnimationFrame(t));});},e.prototype.createThrottledScrollHandler=function(){function t(){e.handleScroll(),e.didScroll=!1;}var e=this;this.adapter.on("scroll.waypoints",function(){(!e.didScroll||n.isTouch)&&(e.didScroll=!0,n.requestAnimationFrame(t));});},e.prototype.handleResize=function(){n.Context.refreshAll();},e.prototype.handleScroll=function(){var t={},e={horizontal:{newScroll:this.adapter.scrollLeft(),oldScroll:this.oldScroll.x,forward:"right",backward:"left"},vertical:{newScroll:this.adapter.scrollTop(),oldScroll:this.oldScroll.y,forward:"down",backward:"up"}};for(var i in e){var o=e[i],n=o.newScroll>o.oldScroll,r=n?o.forward:o.backward;for(var s in this.waypoints[i]){var a=this.waypoints[i][s];if(null!==a.triggerPoint){var l=o.oldScroll<a.triggerPoint,h=o.newScroll>=a.triggerPoint,p=l&&h,u=!l&&!h;(p||u)&&(a.queueTrigger(r),t[a.group.id]=a.group);}}}for(var c in t)t[c].flushTriggers();this.oldScroll={x:e.horizontal.newScroll,y:e.vertical.newScroll};},e.prototype.innerHeight=function(){return this.element==this.element.window?n.viewportHeight():this.adapter.innerHeight()},e.prototype.remove=function(t){delete this.waypoints[t.axis][t.key],this.checkEmpty();},e.prototype.innerWidth=function(){return this.element==this.element.window?n.viewportWidth():this.adapter.innerWidth()},e.prototype.destroy=function(){var t=[];for(var e in this.waypoints)for(var i in this.waypoints[e])t.push(this.waypoints[e][i]);for(var o=0,n=t.length;n>o;o++)t[o].destroy();},e.prototype.refresh=function(){var t,e=this.element==this.element.window,i=e?void 0:this.adapter.offset(),o={};this.handleScroll(),t={horizontal:{contextOffset:e?0:i.left,contextScroll:e?0:this.oldScroll.x,contextDimension:this.innerWidth(),oldScroll:this.oldScroll.x,forward:"right",backward:"left",offsetProp:"left"},vertical:{contextOffset:e?0:i.top,contextScroll:e?0:this.oldScroll.y,contextDimension:this.innerHeight(),oldScroll:this.oldScroll.y,forward:"down",backward:"up",offsetProp:"top"}};for(var r in t){var s=t[r];for(var a in this.waypoints[r]){var l,h,p,u,c,d=this.waypoints[r][a],f=d.options.offset,w=d.triggerPoint,y=0,g=null==w;d.element!==d.element.window&&(y=d.adapter.offset()[s.offsetProp]),"function"==typeof f?f=f.apply(d):"string"==typeof f&&(f=parseFloat(f),d.options.offset.indexOf("%")>-1&&(f=Math.ceil(s.contextDimension*f/100))),l=s.contextScroll-s.contextOffset,d.triggerPoint=Math.floor(y+l-f),h=w<s.oldScroll,p=d.triggerPoint>=s.oldScroll,u=h&&p,c=!h&&!p,!g&&u?(d.queueTrigger(s.backward),o[d.group.id]=d.group):!g&&c?(d.queueTrigger(s.forward),o[d.group.id]=d.group):g&&s.oldScroll>=d.triggerPoint&&(d.queueTrigger(s.forward),o[d.group.id]=d.group);}}return n.requestAnimationFrame(function(){for(var t in o)o[t].flushTriggers();}),this},e.findOrCreateByElement=function(t){return e.findByElement(t)||new e(t)},e.refreshAll=function(){for(var t in o)o[t].refresh();},e.findByElement=function(t){return o[t.waypointContextKey]},window.onload=function(){r&&r(),e.refreshAll();},n.requestAnimationFrame=function(e){var i=window.requestAnimationFrame||window.mozRequestAnimationFrame||window.webkitRequestAnimationFrame||t;i.call(window,e);},n.Context=e;}(),function(){function t(t,e){return t.triggerPoint-e.triggerPoint}function e(t,e){return e.triggerPoint-t.triggerPoint}function i(t){this.name=t.name,this.axis=t.axis,this.id=this.name+"-"+this.axis,this.waypoints=[],this.clearTriggerQueues(),o[this.axis][this.name]=this;}var o={vertical:{},horizontal:{}},n=window.Waypoint;i.prototype.add=function(t){this.waypoints.push(t);},i.prototype.clearTriggerQueues=function(){this.triggerQueues={up:[],down:[],left:[],right:[]};},i.prototype.flushTriggers=function(){for(var i in this.triggerQueues){var o=this.triggerQueues[i],n="up"===i||"left"===i;o.sort(n?e:t);for(var r=0,s=o.length;s>r;r+=1){var a=o[r];(a.options.continuous||r===o.length-1)&&a.trigger([i]);}}this.clearTriggerQueues();},i.prototype.next=function(e){this.waypoints.sort(t);var i=n.Adapter.inArray(e,this.waypoints),o=i===this.waypoints.length-1;return o?null:this.waypoints[i+1]},i.prototype.previous=function(e){this.waypoints.sort(t);var i=n.Adapter.inArray(e,this.waypoints);return i?this.waypoints[i-1]:null},i.prototype.queueTrigger=function(t,e){this.triggerQueues[e].push(t);},i.prototype.remove=function(t){var e=n.Adapter.inArray(t,this.waypoints);e>-1&&this.waypoints.splice(e,1);},i.prototype.first=function(){return this.waypoints[0]},i.prototype.last=function(){return this.waypoints[this.waypoints.length-1]},i.findOrCreate=function(t){return o[t.axis][t.name]||new i(t)},n.Group=i;}(),function(){function t(t){this.$element=e(t);}var e=window.jQuery,i=window.Waypoint;e.each(["innerHeight","innerWidth","off","offset","on","outerHeight","outerWidth","scrollLeft","scrollTop"],function(e,i){t.prototype[i]=function(){var t=Array.prototype.slice.call(arguments);return this.$element[i].apply(this.$element,t)};}),e.each(["extend","inArray","isEmptyObject"],function(i,o){t[o]=e[o];}),i.adapters.push({name:"jquery",Adapter:t}),i.Adapter=t;}(),function(){function t(t){return function(){var i=[],o=arguments[0];return t.isFunction(arguments[0])&&(o=t.extend({},arguments[1]),o.handler=arguments[0]),this.each(function(){var n=t.extend({},o,{element:this});"string"==typeof n.context&&(n.context=t(this).closest(n.context)[0]),i.push(new e(n));}),i}}var e=window.Waypoint;window.jQuery&&(window.jQuery.fn.waypoint=t(window.jQuery)),window.Zepto&&(window.Zepto.fn.waypoint=t(window.Zepto));}();

	const scrollWayPoint = () => {
	  //consoleHello('scrollWayPoint');
	  (function ($) {
	    /*
	    //default waypoint flavour
	    var waypoint = new Waypoint({
	        element: document.getElementById('waypoint_anchor'),
	        handler: function() {
	            console.log('Basic waypoint triggered')
	        }
	    });
	    */

	    //Toggle class visible in all .sidebar-block when they appear in viewport
	    $('body').find('.sidebar-block-wrapper').each(function () {
	      let wrapper = $(this);
	      let sidebar = wrapper.find('.sidebar-block');

	      //Fade in sections
	      wrapper.waypoint(function (direction) {
	        if (direction === 'down') {
	          sidebar.addClass("mobile_fixed");
	        }
	      }, {
	        offset: '90%'
	      });
	      wrapper.waypoint(function (direction) {
	        if (direction === 'down') {
	          sidebar.removeClass("mobile_fixed");
	        }
	      }, {
	        offset: '-10%'
	      });
	      wrapper.waypoint(function (direction) {
	        if (direction === 'up') {
	          sidebar.removeClass("mobile_fixed");
	        }
	      }, {
	        offset: '90%'
	      });
	      wrapper.waypoint(function (direction) {
	        if (direction === 'up') {
	          sidebar.addClass("mobile_fixed");
	        }
	      }, {
	        offset: '-10%'
	      });
	    });

	    //jquery waypoint flavour
	    $('body').find('.entry-content > *:not(.nowaypoint) , #phpPosts > .col, footer.entry-footer > *').each(function () {
	      let $section = $(this);

	      //Fade in sections
	      $section.waypoint(function (direction) {
	        if (direction === 'down') {
	          $section.addClass("scroll-visible");
	        }
	      }, {
	        offset: '90%'
	      });
	    });
	    $('#wrapper-footer').waypoint(function (direction) {
	      if (direction === 'down') {
	        $('body').addClass("force-hide-block-back-background");
	      }
	    }, {
	      offset: '95%'
	    });
	    $('#wrapper-footer').waypoint(function (direction) {
	      if (direction === 'up') {
	        $('body').removeClass("force-hide-block-back-background");
	      }
	    }, {
	      offset: '95%'
	    });

	    //Mobile -> Fixed top menu in home animation
	    if ($('body').hasClass('home')) {
	      $('body').addClass("no-mobile-scrolled");
	      $('.entry-content').waypoint(function (direction) {
	        if (direction === 'down') {
	          //console.log( '.entry-content appeared' )
	          $('body').removeClass("no-mobile-scrolled");
	        }
	      }, {
	        offset: '15%'
	      });
	      $('.entry-content').waypoint(function (direction) {
	        if (direction === 'up') {
	          //console.log( '.entry-content disappeared' )
	          $('body').addClass("no-mobile-scrolled");
	        }
	      }, {
	        offset: '15%'
	      });
	    }
	  })(jQuery);
	};

	/*! @vimeo/player v2.30.1 | (c) 2025 Vimeo | MIT License | https://github.com/vimeo/player.js */
	function _iterableToArrayLimit(arr, i) {
	  var _i = null == arr ? null : "undefined" != typeof Symbol && arr[Symbol.iterator] || arr["@@iterator"];
	  if (null != _i) {
	    var _s,
	      _e,
	      _x,
	      _r,
	      _arr = [],
	      _n = !0,
	      _d = !1;
	    try {
	      if (_x = (_i = _i.call(arr)).next, 0 === i) {
	        if (Object(_i) !== _i) return;
	        _n = !1;
	      } else for (; !(_n = (_s = _x.call(_i)).done) && (_arr.push(_s.value), _arr.length !== i); _n = !0);
	    } catch (err) {
	      _d = !0, _e = err;
	    } finally {
	      try {
	        if (!_n && null != _i.return && (_r = _i.return(), Object(_r) !== _r)) return;
	      } finally {
	        if (_d) throw _e;
	      }
	    }
	    return _arr;
	  }
	}
	function ownKeys(object, enumerableOnly) {
	  var keys = Object.keys(object);
	  if (Object.getOwnPropertySymbols) {
	    var symbols = Object.getOwnPropertySymbols(object);
	    enumerableOnly && (symbols = symbols.filter(function (sym) {
	      return Object.getOwnPropertyDescriptor(object, sym).enumerable;
	    })), keys.push.apply(keys, symbols);
	  }
	  return keys;
	}
	function _objectSpread2(target) {
	  for (var i = 1; i < arguments.length; i++) {
	    var source = null != arguments[i] ? arguments[i] : {};
	    i % 2 ? ownKeys(Object(source), !0).forEach(function (key) {
	      _defineProperty(target, key, source[key]);
	    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) {
	      Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
	    });
	  }
	  return target;
	}
	function _regeneratorRuntime() {
	  _regeneratorRuntime = function () {
	    return exports;
	  };
	  var exports = {},
	    Op = Object.prototype,
	    hasOwn = Op.hasOwnProperty,
	    defineProperty = Object.defineProperty || function (obj, key, desc) {
	      obj[key] = desc.value;
	    },
	    $Symbol = "function" == typeof Symbol ? Symbol : {},
	    iteratorSymbol = $Symbol.iterator || "@@iterator",
	    asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator",
	    toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";
	  function define(obj, key, value) {
	    return Object.defineProperty(obj, key, {
	      value: value,
	      enumerable: !0,
	      configurable: !0,
	      writable: !0
	    }), obj[key];
	  }
	  try {
	    define({}, "");
	  } catch (err) {
	    define = function (obj, key, value) {
	      return obj[key] = value;
	    };
	  }
	  function wrap(innerFn, outerFn, self, tryLocsList) {
	    var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator,
	      generator = Object.create(protoGenerator.prototype),
	      context = new Context(tryLocsList || []);
	    return defineProperty(generator, "_invoke", {
	      value: makeInvokeMethod(innerFn, self, context)
	    }), generator;
	  }
	  function tryCatch(fn, obj, arg) {
	    try {
	      return {
	        type: "normal",
	        arg: fn.call(obj, arg)
	      };
	    } catch (err) {
	      return {
	        type: "throw",
	        arg: err
	      };
	    }
	  }
	  exports.wrap = wrap;
	  var ContinueSentinel = {};
	  function Generator() {}
	  function GeneratorFunction() {}
	  function GeneratorFunctionPrototype() {}
	  var IteratorPrototype = {};
	  define(IteratorPrototype, iteratorSymbol, function () {
	    return this;
	  });
	  var getProto = Object.getPrototypeOf,
	    NativeIteratorPrototype = getProto && getProto(getProto(values([])));
	  NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol) && (IteratorPrototype = NativeIteratorPrototype);
	  var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype);
	  function defineIteratorMethods(prototype) {
	    ["next", "throw", "return"].forEach(function (method) {
	      define(prototype, method, function (arg) {
	        return this._invoke(method, arg);
	      });
	    });
	  }
	  function AsyncIterator(generator, PromiseImpl) {
	    function invoke(method, arg, resolve, reject) {
	      var record = tryCatch(generator[method], generator, arg);
	      if ("throw" !== record.type) {
	        var result = record.arg,
	          value = result.value;
	        return value && "object" == typeof value && hasOwn.call(value, "__await") ? PromiseImpl.resolve(value.__await).then(function (value) {
	          invoke("next", value, resolve, reject);
	        }, function (err) {
	          invoke("throw", err, resolve, reject);
	        }) : PromiseImpl.resolve(value).then(function (unwrapped) {
	          result.value = unwrapped, resolve(result);
	        }, function (error) {
	          return invoke("throw", error, resolve, reject);
	        });
	      }
	      reject(record.arg);
	    }
	    var previousPromise;
	    defineProperty(this, "_invoke", {
	      value: function (method, arg) {
	        function callInvokeWithMethodAndArg() {
	          return new PromiseImpl(function (resolve, reject) {
	            invoke(method, arg, resolve, reject);
	          });
	        }
	        return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
	      }
	    });
	  }
	  function makeInvokeMethod(innerFn, self, context) {
	    var state = "suspendedStart";
	    return function (method, arg) {
	      if ("executing" === state) throw new Error("Generator is already running");
	      if ("completed" === state) {
	        if ("throw" === method) throw arg;
	        return doneResult();
	      }
	      for (context.method = method, context.arg = arg;;) {
	        var delegate = context.delegate;
	        if (delegate) {
	          var delegateResult = maybeInvokeDelegate(delegate, context);
	          if (delegateResult) {
	            if (delegateResult === ContinueSentinel) continue;
	            return delegateResult;
	          }
	        }
	        if ("next" === context.method) context.sent = context._sent = context.arg;else if ("throw" === context.method) {
	          if ("suspendedStart" === state) throw state = "completed", context.arg;
	          context.dispatchException(context.arg);
	        } else "return" === context.method && context.abrupt("return", context.arg);
	        state = "executing";
	        var record = tryCatch(innerFn, self, context);
	        if ("normal" === record.type) {
	          if (state = context.done ? "completed" : "suspendedYield", record.arg === ContinueSentinel) continue;
	          return {
	            value: record.arg,
	            done: context.done
	          };
	        }
	        "throw" === record.type && (state = "completed", context.method = "throw", context.arg = record.arg);
	      }
	    };
	  }
	  function maybeInvokeDelegate(delegate, context) {
	    var methodName = context.method,
	      method = delegate.iterator[methodName];
	    if (undefined === method) return context.delegate = null, "throw" === methodName && delegate.iterator.return && (context.method = "return", context.arg = undefined, maybeInvokeDelegate(delegate, context), "throw" === context.method) || "return" !== methodName && (context.method = "throw", context.arg = new TypeError("The iterator does not provide a '" + methodName + "' method")), ContinueSentinel;
	    var record = tryCatch(method, delegate.iterator, context.arg);
	    if ("throw" === record.type) return context.method = "throw", context.arg = record.arg, context.delegate = null, ContinueSentinel;
	    var info = record.arg;
	    return info ? info.done ? (context[delegate.resultName] = info.value, context.next = delegate.nextLoc, "return" !== context.method && (context.method = "next", context.arg = undefined), context.delegate = null, ContinueSentinel) : info : (context.method = "throw", context.arg = new TypeError("iterator result is not an object"), context.delegate = null, ContinueSentinel);
	  }
	  function pushTryEntry(locs) {
	    var entry = {
	      tryLoc: locs[0]
	    };
	    1 in locs && (entry.catchLoc = locs[1]), 2 in locs && (entry.finallyLoc = locs[2], entry.afterLoc = locs[3]), this.tryEntries.push(entry);
	  }
	  function resetTryEntry(entry) {
	    var record = entry.completion || {};
	    record.type = "normal", delete record.arg, entry.completion = record;
	  }
	  function Context(tryLocsList) {
	    this.tryEntries = [{
	      tryLoc: "root"
	    }], tryLocsList.forEach(pushTryEntry, this), this.reset(!0);
	  }
	  function values(iterable) {
	    if (iterable) {
	      var iteratorMethod = iterable[iteratorSymbol];
	      if (iteratorMethod) return iteratorMethod.call(iterable);
	      if ("function" == typeof iterable.next) return iterable;
	      if (!isNaN(iterable.length)) {
	        var i = -1,
	          next = function next() {
	            for (; ++i < iterable.length;) if (hasOwn.call(iterable, i)) return next.value = iterable[i], next.done = !1, next;
	            return next.value = undefined, next.done = !0, next;
	          };
	        return next.next = next;
	      }
	    }
	    return {
	      next: doneResult
	    };
	  }
	  function doneResult() {
	    return {
	      value: undefined,
	      done: !0
	    };
	  }
	  return GeneratorFunction.prototype = GeneratorFunctionPrototype, defineProperty(Gp, "constructor", {
	    value: GeneratorFunctionPrototype,
	    configurable: !0
	  }), defineProperty(GeneratorFunctionPrototype, "constructor", {
	    value: GeneratorFunction,
	    configurable: !0
	  }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, toStringTagSymbol, "GeneratorFunction"), exports.isGeneratorFunction = function (genFun) {
	    var ctor = "function" == typeof genFun && genFun.constructor;
	    return !!ctor && (ctor === GeneratorFunction || "GeneratorFunction" === (ctor.displayName || ctor.name));
	  }, exports.mark = function (genFun) {
	    return Object.setPrototypeOf ? Object.setPrototypeOf(genFun, GeneratorFunctionPrototype) : (genFun.__proto__ = GeneratorFunctionPrototype, define(genFun, toStringTagSymbol, "GeneratorFunction")), genFun.prototype = Object.create(Gp), genFun;
	  }, exports.awrap = function (arg) {
	    return {
	      __await: arg
	    };
	  }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, asyncIteratorSymbol, function () {
	    return this;
	  }), exports.AsyncIterator = AsyncIterator, exports.async = function (innerFn, outerFn, self, tryLocsList, PromiseImpl) {
	    void 0 === PromiseImpl && (PromiseImpl = Promise);
	    var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList), PromiseImpl);
	    return exports.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) {
	      return result.done ? result.value : iter.next();
	    });
	  }, defineIteratorMethods(Gp), define(Gp, toStringTagSymbol, "Generator"), define(Gp, iteratorSymbol, function () {
	    return this;
	  }), define(Gp, "toString", function () {
	    return "[object Generator]";
	  }), exports.keys = function (val) {
	    var object = Object(val),
	      keys = [];
	    for (var key in object) keys.push(key);
	    return keys.reverse(), function next() {
	      for (; keys.length;) {
	        var key = keys.pop();
	        if (key in object) return next.value = key, next.done = !1, next;
	      }
	      return next.done = !0, next;
	    };
	  }, exports.values = values, Context.prototype = {
	    constructor: Context,
	    reset: function (skipTempReset) {
	      if (this.prev = 0, this.next = 0, this.sent = this._sent = undefined, this.done = !1, this.delegate = null, this.method = "next", this.arg = undefined, this.tryEntries.forEach(resetTryEntry), !skipTempReset) for (var name in this) "t" === name.charAt(0) && hasOwn.call(this, name) && !isNaN(+name.slice(1)) && (this[name] = undefined);
	    },
	    stop: function () {
	      this.done = !0;
	      var rootRecord = this.tryEntries[0].completion;
	      if ("throw" === rootRecord.type) throw rootRecord.arg;
	      return this.rval;
	    },
	    dispatchException: function (exception) {
	      if (this.done) throw exception;
	      var context = this;
	      function handle(loc, caught) {
	        return record.type = "throw", record.arg = exception, context.next = loc, caught && (context.method = "next", context.arg = undefined), !!caught;
	      }
	      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
	        var entry = this.tryEntries[i],
	          record = entry.completion;
	        if ("root" === entry.tryLoc) return handle("end");
	        if (entry.tryLoc <= this.prev) {
	          var hasCatch = hasOwn.call(entry, "catchLoc"),
	            hasFinally = hasOwn.call(entry, "finallyLoc");
	          if (hasCatch && hasFinally) {
	            if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0);
	            if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc);
	          } else if (hasCatch) {
	            if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0);
	          } else {
	            if (!hasFinally) throw new Error("try statement without catch or finally");
	            if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc);
	          }
	        }
	      }
	    },
	    abrupt: function (type, arg) {
	      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
	        var entry = this.tryEntries[i];
	        if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) {
	          var finallyEntry = entry;
	          break;
	        }
	      }
	      finallyEntry && ("break" === type || "continue" === type) && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc && (finallyEntry = null);
	      var record = finallyEntry ? finallyEntry.completion : {};
	      return record.type = type, record.arg = arg, finallyEntry ? (this.method = "next", this.next = finallyEntry.finallyLoc, ContinueSentinel) : this.complete(record);
	    },
	    complete: function (record, afterLoc) {
	      if ("throw" === record.type) throw record.arg;
	      return "break" === record.type || "continue" === record.type ? this.next = record.arg : "return" === record.type ? (this.rval = this.arg = record.arg, this.method = "return", this.next = "end") : "normal" === record.type && afterLoc && (this.next = afterLoc), ContinueSentinel;
	    },
	    finish: function (finallyLoc) {
	      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
	        var entry = this.tryEntries[i];
	        if (entry.finallyLoc === finallyLoc) return this.complete(entry.completion, entry.afterLoc), resetTryEntry(entry), ContinueSentinel;
	      }
	    },
	    catch: function (tryLoc) {
	      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
	        var entry = this.tryEntries[i];
	        if (entry.tryLoc === tryLoc) {
	          var record = entry.completion;
	          if ("throw" === record.type) {
	            var thrown = record.arg;
	            resetTryEntry(entry);
	          }
	          return thrown;
	        }
	      }
	      throw new Error("illegal catch attempt");
	    },
	    delegateYield: function (iterable, resultName, nextLoc) {
	      return this.delegate = {
	        iterator: values(iterable),
	        resultName: resultName,
	        nextLoc: nextLoc
	      }, "next" === this.method && (this.arg = undefined), ContinueSentinel;
	    }
	  }, exports;
	}
	function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
	  try {
	    var info = gen[key](arg);
	    var value = info.value;
	  } catch (error) {
	    reject(error);
	    return;
	  }
	  if (info.done) {
	    resolve(value);
	  } else {
	    Promise.resolve(value).then(_next, _throw);
	  }
	}
	function _asyncToGenerator(fn) {
	  return function () {
	    var self = this,
	      args = arguments;
	    return new Promise(function (resolve, reject) {
	      var gen = fn.apply(self, args);
	      function _next(value) {
	        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
	      }
	      function _throw(err) {
	        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
	      }
	      _next(undefined);
	    });
	  };
	}
	function _classCallCheck(instance, Constructor) {
	  if (!(instance instanceof Constructor)) {
	    throw new TypeError("Cannot call a class as a function");
	  }
	}
	function _defineProperties(target, props) {
	  for (var i = 0; i < props.length; i++) {
	    var descriptor = props[i];
	    descriptor.enumerable = descriptor.enumerable || false;
	    descriptor.configurable = true;
	    if ("value" in descriptor) descriptor.writable = true;
	    Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
	  }
	}
	function _createClass(Constructor, protoProps, staticProps) {
	  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
	  if (staticProps) _defineProperties(Constructor, staticProps);
	  Object.defineProperty(Constructor, "prototype", {
	    writable: false
	  });
	  return Constructor;
	}
	function _defineProperty(obj, key, value) {
	  key = _toPropertyKey(key);
	  if (key in obj) {
	    Object.defineProperty(obj, key, {
	      value: value,
	      enumerable: true,
	      configurable: true,
	      writable: true
	    });
	  } else {
	    obj[key] = value;
	  }
	  return obj;
	}
	function _inherits(subClass, superClass) {
	  if (typeof superClass !== "function" && superClass !== null) {
	    throw new TypeError("Super expression must either be null or a function");
	  }
	  subClass.prototype = Object.create(superClass && superClass.prototype, {
	    constructor: {
	      value: subClass,
	      writable: true,
	      configurable: true
	    }
	  });
	  Object.defineProperty(subClass, "prototype", {
	    writable: false
	  });
	  if (superClass) _setPrototypeOf(subClass, superClass);
	}
	function _getPrototypeOf(o) {
	  _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) {
	    return o.__proto__ || Object.getPrototypeOf(o);
	  };
	  return _getPrototypeOf(o);
	}
	function _setPrototypeOf(o, p) {
	  _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) {
	    o.__proto__ = p;
	    return o;
	  };
	  return _setPrototypeOf(o, p);
	}
	function _isNativeReflectConstruct() {
	  if (typeof Reflect === "undefined" || !Reflect.construct) return false;
	  if (Reflect.construct.sham) return false;
	  if (typeof Proxy === "function") return true;
	  try {
	    Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
	    return true;
	  } catch (e) {
	    return false;
	  }
	}
	function _construct(Parent, args, Class) {
	  if (_isNativeReflectConstruct()) {
	    _construct = Reflect.construct.bind();
	  } else {
	    _construct = function _construct(Parent, args, Class) {
	      var a = [null];
	      a.push.apply(a, args);
	      var Constructor = Function.bind.apply(Parent, a);
	      var instance = new Constructor();
	      if (Class) _setPrototypeOf(instance, Class.prototype);
	      return instance;
	    };
	  }
	  return _construct.apply(null, arguments);
	}
	function _isNativeFunction(fn) {
	  return Function.toString.call(fn).indexOf("[native code]") !== -1;
	}
	function _wrapNativeSuper(Class) {
	  var _cache = typeof Map === "function" ? new Map() : undefined;
	  _wrapNativeSuper = function _wrapNativeSuper(Class) {
	    if (Class === null || !_isNativeFunction(Class)) return Class;
	    if (typeof Class !== "function") {
	      throw new TypeError("Super expression must either be null or a function");
	    }
	    if (typeof _cache !== "undefined") {
	      if (_cache.has(Class)) return _cache.get(Class);
	      _cache.set(Class, Wrapper);
	    }
	    function Wrapper() {
	      return _construct(Class, arguments, _getPrototypeOf(this).constructor);
	    }
	    Wrapper.prototype = Object.create(Class.prototype, {
	      constructor: {
	        value: Wrapper,
	        enumerable: false,
	        writable: true,
	        configurable: true
	      }
	    });
	    return _setPrototypeOf(Wrapper, Class);
	  };
	  return _wrapNativeSuper(Class);
	}
	function _assertThisInitialized(self) {
	  if (self === void 0) {
	    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	  }
	  return self;
	}
	function _possibleConstructorReturn(self, call) {
	  if (call && (typeof call === "object" || typeof call === "function")) {
	    return call;
	  } else if (call !== void 0) {
	    throw new TypeError("Derived constructors may only return object or undefined");
	  }
	  return _assertThisInitialized(self);
	}
	function _createSuper(Derived) {
	  var hasNativeReflectConstruct = _isNativeReflectConstruct();
	  return function _createSuperInternal() {
	    var Super = _getPrototypeOf(Derived),
	      result;
	    if (hasNativeReflectConstruct) {
	      var NewTarget = _getPrototypeOf(this).constructor;
	      result = Reflect.construct(Super, arguments, NewTarget);
	    } else {
	      result = Super.apply(this, arguments);
	    }
	    return _possibleConstructorReturn(this, result);
	  };
	}
	function _slicedToArray(arr, i) {
	  return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
	}
	function _arrayWithHoles(arr) {
	  if (Array.isArray(arr)) return arr;
	}
	function _unsupportedIterableToArray(o, minLen) {
	  if (!o) return;
	  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
	  var n = Object.prototype.toString.call(o).slice(8, -1);
	  if (n === "Object" && o.constructor) n = o.constructor.name;
	  if (n === "Map" || n === "Set") return Array.from(o);
	  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
	}
	function _arrayLikeToArray(arr, len) {
	  if (len == null || len > arr.length) len = arr.length;
	  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
	  return arr2;
	}
	function _nonIterableRest() {
	  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}
	function _toPrimitive(input, hint) {
	  if (typeof input !== "object" || input === null) return input;
	  var prim = input[Symbol.toPrimitive];
	  if (prim !== undefined) {
	    var res = prim.call(input, hint || "default");
	    if (typeof res !== "object") return res;
	    throw new TypeError("@@toPrimitive must return a primitive value.");
	  }
	  return (hint === "string" ? String : Number)(input);
	}
	function _toPropertyKey(arg) {
	  var key = _toPrimitive(arg, "string");
	  return typeof key === "symbol" ? key : String(key);
	}

	/**
	 * @module lib/functions
	 */

	/**
	 * Check to see this is a Node environment.
	 * @type {boolean}
	 */
	/* global global */
	var isNode = typeof global !== 'undefined' && {}.toString.call(global) === '[object global]';

	/**
	 * Check to see if this is a Bun environment.
	 * @see https://bun.sh/guides/util/detect-bun
	 * @type {boolean}
	 */
	var isBun = typeof Bun !== 'undefined';

	/**
	 * Check to see if this is a Deno environment.
	 * @see https://docs.deno.com/api/deno/~/Deno
	 * @type {boolean}
	 */
	var isDeno = typeof Deno !== 'undefined';

	/**
	 * Check if this is a server runtime
	 * @type {boolean}
	 */
	var isServerRuntime = isNode || isBun || isDeno;

	/**
	 * Get the name of the method for a given getter or setter.
	 *
	 * @param {string} prop The name of the property.
	 * @param {string} type Either “get” or “set”.
	 * @return {string}
	 */
	function getMethodName(prop, type) {
	  if (prop.indexOf(type.toLowerCase()) === 0) {
	    return prop;
	  }
	  return "".concat(type.toLowerCase()).concat(prop.substr(0, 1).toUpperCase()).concat(prop.substr(1));
	}

	/**
	 * Check to see if the object is a DOM Element.
	 *
	 * @param {*} element The object to check.
	 * @return {boolean}
	 */
	function isDomElement(element) {
	  return Boolean(element && element.nodeType === 1 && 'nodeName' in element && element.ownerDocument && element.ownerDocument.defaultView);
	}

	/**
	 * Check to see whether the value is a number.
	 *
	 * @see http://dl.dropboxusercontent.com/u/35146/js/tests/isNumber.html
	 * @param {*} value The value to check.
	 * @param {boolean} integer Check if the value is an integer.
	 * @return {boolean}
	 */
	function isInteger(value) {
	  // eslint-disable-next-line eqeqeq
	  return !isNaN(parseFloat(value)) && isFinite(value) && Math.floor(value) == value;
	}

	/**
	 * Check to see if the URL is a Vimeo url.
	 *
	 * @param {string} url The url string.
	 * @return {boolean}
	 */
	function isVimeoUrl(url) {
	  return /^(https?:)?\/\/((((player|www)\.)?vimeo\.com)|((player\.)?[a-zA-Z0-9-]+\.(videoji\.(hk|cn)|vimeo\.work)))(?=$|\/)/.test(url);
	}

	/**
	 * Check to see if the URL is for a Vimeo embed.
	 *
	 * @param {string} url The url string.
	 * @return {boolean}
	 */
	function isVimeoEmbed(url) {
	  var expr = /^https:\/\/player\.((vimeo\.com)|([a-zA-Z0-9-]+\.(videoji\.(hk|cn)|vimeo\.work)))\/video\/\d+/;
	  return expr.test(url);
	}
	function getOembedDomain(url) {
	  var match = (url || '').match(/^(?:https?:)?(?:\/\/)?([^/?]+)/);
	  var domain = (match && match[1] || '').replace('player.', '');
	  var customDomains = ['.videoji.hk', '.vimeo.work', '.videoji.cn'];
	  for (var _i = 0, _customDomains = customDomains; _i < _customDomains.length; _i++) {
	    var customDomain = _customDomains[_i];
	    if (domain.endsWith(customDomain)) {
	      return domain;
	    }
	  }
	  return 'vimeo.com';
	}

	/**
	 * Get the Vimeo URL from an element.
	 * The element must have either a data-vimeo-id or data-vimeo-url attribute.
	 *
	 * @param {object} oEmbedParameters The oEmbed parameters.
	 * @return {string}
	 */
	function getVimeoUrl() {
	  var oEmbedParameters = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
	  var id = oEmbedParameters.id;
	  var url = oEmbedParameters.url;
	  var idOrUrl = id || url;
	  if (!idOrUrl) {
	    throw new Error('An id or url must be passed, either in an options object or as a data-vimeo-id or data-vimeo-url attribute.');
	  }
	  if (isInteger(idOrUrl)) {
	    return "https://vimeo.com/".concat(idOrUrl);
	  }
	  if (isVimeoUrl(idOrUrl)) {
	    return idOrUrl.replace('http:', 'https:');
	  }
	  if (id) {
	    throw new TypeError("\u201C".concat(id, "\u201D is not a valid video id."));
	  }
	  throw new TypeError("\u201C".concat(idOrUrl, "\u201D is not a vimeo.com url."));
	}

	/* eslint-disable max-params */
	/**
	 * A utility method for attaching and detaching event handlers
	 *
	 * @param {EventTarget} target
	 * @param {string | string[]} eventName
	 * @param {function} callback
	 * @param {'addEventListener' | 'on'} onName
	 * @param {'removeEventListener' | 'off'} offName
	 * @return {{cancel: (function(): void)}}
	 */
	var subscribe = function subscribe(target, eventName, callback) {
	  var onName = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'addEventListener';
	  var offName = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 'removeEventListener';
	  var eventNames = typeof eventName === 'string' ? [eventName] : eventName;
	  eventNames.forEach(function (evName) {
	    target[onName](evName, callback);
	  });
	  return {
	    cancel: function cancel() {
	      return eventNames.forEach(function (evName) {
	        return target[offName](evName, callback);
	      });
	    }
	  };
	};

	/**
	 * Find the iframe element that contains a specific source window
	 *
	 * @param {Window} sourceWindow The source window to find the iframe for
	 * @param {Document} [doc=document] The document to search within
	 * @return {HTMLIFrameElement|null} The iframe element if found, otherwise null
	 */
	function findIframeBySourceWindow(sourceWindow) {
	  var doc = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : document;
	  if (!sourceWindow || !doc || typeof doc.querySelectorAll !== 'function') {
	    return null;
	  }
	  var iframes = doc.querySelectorAll('iframe');
	  for (var i = 0; i < iframes.length; i++) {
	    if (iframes[i] && iframes[i].contentWindow === sourceWindow) {
	      return iframes[i];
	    }
	  }
	  return null;
	}

	var arrayIndexOfSupport = typeof Array.prototype.indexOf !== 'undefined';
	var postMessageSupport = typeof window !== 'undefined' && typeof window.postMessage !== 'undefined';
	if (!isServerRuntime && (!arrayIndexOfSupport || !postMessageSupport)) {
	  throw new Error('Sorry, the Vimeo Player API is not available in this browser.');
	}

	var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

	function createCommonjsModule(fn, module) {
		return module = { exports: {} }, fn(module, module.exports), module.exports;
	}

	/*!
	 * weakmap-polyfill v2.0.4 - ECMAScript6 WeakMap polyfill
	 * https://github.com/polygonplanet/weakmap-polyfill
	 * Copyright (c) 2015-2021 polygonplanet <polygon.planet.aqua@gmail.com>
	 * @license MIT
	 */

	(function (self) {

	  if (self.WeakMap) {
	    return;
	  }
	  var hasOwnProperty = Object.prototype.hasOwnProperty;
	  var hasDefine = Object.defineProperty && function () {
	    try {
	      // Avoid IE8's broken Object.defineProperty
	      return Object.defineProperty({}, 'x', {
	        value: 1
	      }).x === 1;
	    } catch (e) {}
	  }();
	  var defineProperty = function (object, name, value) {
	    if (hasDefine) {
	      Object.defineProperty(object, name, {
	        configurable: true,
	        writable: true,
	        value: value
	      });
	    } else {
	      object[name] = value;
	    }
	  };
	  self.WeakMap = function () {
	    // ECMA-262 23.3 WeakMap Objects
	    function WeakMap() {
	      if (this === void 0) {
	        throw new TypeError("Constructor WeakMap requires 'new'");
	      }
	      defineProperty(this, '_id', genId('_WeakMap'));

	      // ECMA-262 23.3.1.1 WeakMap([iterable])
	      if (arguments.length > 0) {
	        // Currently, WeakMap `iterable` argument is not supported
	        throw new TypeError('WeakMap iterable is not supported');
	      }
	    }

	    // ECMA-262 23.3.3.2 WeakMap.prototype.delete(key)
	    defineProperty(WeakMap.prototype, 'delete', function (key) {
	      checkInstance(this, 'delete');
	      if (!isObject(key)) {
	        return false;
	      }
	      var entry = key[this._id];
	      if (entry && entry[0] === key) {
	        delete key[this._id];
	        return true;
	      }
	      return false;
	    });

	    // ECMA-262 23.3.3.3 WeakMap.prototype.get(key)
	    defineProperty(WeakMap.prototype, 'get', function (key) {
	      checkInstance(this, 'get');
	      if (!isObject(key)) {
	        return void 0;
	      }
	      var entry = key[this._id];
	      if (entry && entry[0] === key) {
	        return entry[1];
	      }
	      return void 0;
	    });

	    // ECMA-262 23.3.3.4 WeakMap.prototype.has(key)
	    defineProperty(WeakMap.prototype, 'has', function (key) {
	      checkInstance(this, 'has');
	      if (!isObject(key)) {
	        return false;
	      }
	      var entry = key[this._id];
	      if (entry && entry[0] === key) {
	        return true;
	      }
	      return false;
	    });

	    // ECMA-262 23.3.3.5 WeakMap.prototype.set(key, value)
	    defineProperty(WeakMap.prototype, 'set', function (key, value) {
	      checkInstance(this, 'set');
	      if (!isObject(key)) {
	        throw new TypeError('Invalid value used as weak map key');
	      }
	      var entry = key[this._id];
	      if (entry && entry[0] === key) {
	        entry[1] = value;
	        return this;
	      }
	      defineProperty(key, this._id, [key, value]);
	      return this;
	    });
	    function checkInstance(x, methodName) {
	      if (!isObject(x) || !hasOwnProperty.call(x, '_id')) {
	        throw new TypeError(methodName + ' method called on incompatible receiver ' + typeof x);
	      }
	    }
	    function genId(prefix) {
	      return prefix + '_' + rand() + '.' + rand();
	    }
	    function rand() {
	      return Math.random().toString().substring(2);
	    }
	    defineProperty(WeakMap, '_polyfill', true);
	    return WeakMap;
	  }();
	  function isObject(x) {
	    return Object(x) === x;
	  }
	})(typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : typeof commonjsGlobal !== 'undefined' ? commonjsGlobal : commonjsGlobal);

	var npo_src = createCommonjsModule(function (module) {
	/*! Native Promise Only
	    v0.8.1 (c) Kyle Simpson
	    MIT License: http://getify.mit-license.org
	*/

	(function UMD(name, context, definition) {
	  // special form of UMD for polyfilling across evironments
	  context[name] = context[name] || definition();
	  if (module.exports) {
	    module.exports = context[name];
	  }
	})("Promise", typeof commonjsGlobal != "undefined" ? commonjsGlobal : commonjsGlobal, function DEF() {

	  var builtInProp,
	    cycle,
	    scheduling_queue,
	    ToString = Object.prototype.toString,
	    timer = typeof setImmediate != "undefined" ? function timer(fn) {
	      return setImmediate(fn);
	    } : setTimeout;

	  // dammit, IE8.
	  try {
	    Object.defineProperty({}, "x", {});
	    builtInProp = function builtInProp(obj, name, val, config) {
	      return Object.defineProperty(obj, name, {
	        value: val,
	        writable: true,
	        configurable: config !== false
	      });
	    };
	  } catch (err) {
	    builtInProp = function builtInProp(obj, name, val) {
	      obj[name] = val;
	      return obj;
	    };
	  }

	  // Note: using a queue instead of array for efficiency
	  scheduling_queue = function Queue() {
	    var first, last, item;
	    function Item(fn, self) {
	      this.fn = fn;
	      this.self = self;
	      this.next = void 0;
	    }
	    return {
	      add: function add(fn, self) {
	        item = new Item(fn, self);
	        if (last) {
	          last.next = item;
	        } else {
	          first = item;
	        }
	        last = item;
	        item = void 0;
	      },
	      drain: function drain() {
	        var f = first;
	        first = last = cycle = void 0;
	        while (f) {
	          f.fn.call(f.self);
	          f = f.next;
	        }
	      }
	    };
	  }();
	  function schedule(fn, self) {
	    scheduling_queue.add(fn, self);
	    if (!cycle) {
	      cycle = timer(scheduling_queue.drain);
	    }
	  }

	  // promise duck typing
	  function isThenable(o) {
	    var _then,
	      o_type = typeof o;
	    if (o != null && (o_type == "object" || o_type == "function")) {
	      _then = o.then;
	    }
	    return typeof _then == "function" ? _then : false;
	  }
	  function notify() {
	    for (var i = 0; i < this.chain.length; i++) {
	      notifyIsolated(this, this.state === 1 ? this.chain[i].success : this.chain[i].failure, this.chain[i]);
	    }
	    this.chain.length = 0;
	  }

	  // NOTE: This is a separate function to isolate
	  // the `try..catch` so that other code can be
	  // optimized better
	  function notifyIsolated(self, cb, chain) {
	    var ret, _then;
	    try {
	      if (cb === false) {
	        chain.reject(self.msg);
	      } else {
	        if (cb === true) {
	          ret = self.msg;
	        } else {
	          ret = cb.call(void 0, self.msg);
	        }
	        if (ret === chain.promise) {
	          chain.reject(TypeError("Promise-chain cycle"));
	        } else if (_then = isThenable(ret)) {
	          _then.call(ret, chain.resolve, chain.reject);
	        } else {
	          chain.resolve(ret);
	        }
	      }
	    } catch (err) {
	      chain.reject(err);
	    }
	  }
	  function resolve(msg) {
	    var _then,
	      self = this;

	    // already triggered?
	    if (self.triggered) {
	      return;
	    }
	    self.triggered = true;

	    // unwrap
	    if (self.def) {
	      self = self.def;
	    }
	    try {
	      if (_then = isThenable(msg)) {
	        schedule(function () {
	          var def_wrapper = new MakeDefWrapper(self);
	          try {
	            _then.call(msg, function $resolve$() {
	              resolve.apply(def_wrapper, arguments);
	            }, function $reject$() {
	              reject.apply(def_wrapper, arguments);
	            });
	          } catch (err) {
	            reject.call(def_wrapper, err);
	          }
	        });
	      } else {
	        self.msg = msg;
	        self.state = 1;
	        if (self.chain.length > 0) {
	          schedule(notify, self);
	        }
	      }
	    } catch (err) {
	      reject.call(new MakeDefWrapper(self), err);
	    }
	  }
	  function reject(msg) {
	    var self = this;

	    // already triggered?
	    if (self.triggered) {
	      return;
	    }
	    self.triggered = true;

	    // unwrap
	    if (self.def) {
	      self = self.def;
	    }
	    self.msg = msg;
	    self.state = 2;
	    if (self.chain.length > 0) {
	      schedule(notify, self);
	    }
	  }
	  function iteratePromises(Constructor, arr, resolver, rejecter) {
	    for (var idx = 0; idx < arr.length; idx++) {
	      (function IIFE(idx) {
	        Constructor.resolve(arr[idx]).then(function $resolver$(msg) {
	          resolver(idx, msg);
	        }, rejecter);
	      })(idx);
	    }
	  }
	  function MakeDefWrapper(self) {
	    this.def = self;
	    this.triggered = false;
	  }
	  function MakeDef(self) {
	    this.promise = self;
	    this.state = 0;
	    this.triggered = false;
	    this.chain = [];
	    this.msg = void 0;
	  }
	  function Promise(executor) {
	    if (typeof executor != "function") {
	      throw TypeError("Not a function");
	    }
	    if (this.__NPO__ !== 0) {
	      throw TypeError("Not a promise");
	    }

	    // instance shadowing the inherited "brand"
	    // to signal an already "initialized" promise
	    this.__NPO__ = 1;
	    var def = new MakeDef(this);
	    this["then"] = function then(success, failure) {
	      var o = {
	        success: typeof success == "function" ? success : true,
	        failure: typeof failure == "function" ? failure : false
	      };
	      // Note: `then(..)` itself can be borrowed to be used against
	      // a different promise constructor for making the chained promise,
	      // by substituting a different `this` binding.
	      o.promise = new this.constructor(function extractChain(resolve, reject) {
	        if (typeof resolve != "function" || typeof reject != "function") {
	          throw TypeError("Not a function");
	        }
	        o.resolve = resolve;
	        o.reject = reject;
	      });
	      def.chain.push(o);
	      if (def.state !== 0) {
	        schedule(notify, def);
	      }
	      return o.promise;
	    };
	    this["catch"] = function $catch$(failure) {
	      return this.then(void 0, failure);
	    };
	    try {
	      executor.call(void 0, function publicResolve(msg) {
	        resolve.call(def, msg);
	      }, function publicReject(msg) {
	        reject.call(def, msg);
	      });
	    } catch (err) {
	      reject.call(def, err);
	    }
	  }
	  var PromisePrototype = builtInProp({}, "constructor", Promise, /*configurable=*/false);

	  // Note: Android 4 cannot use `Object.defineProperty(..)` here
	  Promise.prototype = PromisePrototype;

	  // built-in "brand" to signal an "uninitialized" promise
	  builtInProp(PromisePrototype, "__NPO__", 0, /*configurable=*/false);
	  builtInProp(Promise, "resolve", function Promise$resolve(msg) {
	    var Constructor = this;

	    // spec mandated checks
	    // note: best "isPromise" check that's practical for now
	    if (msg && typeof msg == "object" && msg.__NPO__ === 1) {
	      return msg;
	    }
	    return new Constructor(function executor(resolve, reject) {
	      if (typeof resolve != "function" || typeof reject != "function") {
	        throw TypeError("Not a function");
	      }
	      resolve(msg);
	    });
	  });
	  builtInProp(Promise, "reject", function Promise$reject(msg) {
	    return new this(function executor(resolve, reject) {
	      if (typeof resolve != "function" || typeof reject != "function") {
	        throw TypeError("Not a function");
	      }
	      reject(msg);
	    });
	  });
	  builtInProp(Promise, "all", function Promise$all(arr) {
	    var Constructor = this;

	    // spec mandated checks
	    if (ToString.call(arr) != "[object Array]") {
	      return Constructor.reject(TypeError("Not an array"));
	    }
	    if (arr.length === 0) {
	      return Constructor.resolve([]);
	    }
	    return new Constructor(function executor(resolve, reject) {
	      if (typeof resolve != "function" || typeof reject != "function") {
	        throw TypeError("Not a function");
	      }
	      var len = arr.length,
	        msgs = Array(len),
	        count = 0;
	      iteratePromises(Constructor, arr, function resolver(idx, msg) {
	        msgs[idx] = msg;
	        if (++count === len) {
	          resolve(msgs);
	        }
	      }, reject);
	    });
	  });
	  builtInProp(Promise, "race", function Promise$race(arr) {
	    var Constructor = this;

	    // spec mandated checks
	    if (ToString.call(arr) != "[object Array]") {
	      return Constructor.reject(TypeError("Not an array"));
	    }
	    return new Constructor(function executor(resolve, reject) {
	      if (typeof resolve != "function" || typeof reject != "function") {
	        throw TypeError("Not a function");
	      }
	      iteratePromises(Constructor, arr, function resolver(idx, msg) {
	        resolve(msg);
	      }, reject);
	    });
	  });
	  return Promise;
	});
	});

	/**
	 * @module lib/callbacks
	 */

	var callbackMap = new WeakMap();

	/**
	 * Store a callback for a method or event for a player.
	 *
	 * @param {Player} player The player object.
	 * @param {string} name The method or event name.
	 * @param {(function(this:Player, *): void|{resolve: function, reject: function})} callback
	 *        The callback to call or an object with resolve and reject functions for a promise.
	 * @return {void}
	 */
	function storeCallback(player, name, callback) {
	  var playerCallbacks = callbackMap.get(player.element) || {};
	  if (!(name in playerCallbacks)) {
	    playerCallbacks[name] = [];
	  }
	  playerCallbacks[name].push(callback);
	  callbackMap.set(player.element, playerCallbacks);
	}

	/**
	 * Get the callbacks for a player and event or method.
	 *
	 * @param {Player} player The player object.
	 * @param {string} name The method or event name
	 * @return {function[]}
	 */
	function getCallbacks(player, name) {
	  var playerCallbacks = callbackMap.get(player.element) || {};
	  return playerCallbacks[name] || [];
	}

	/**
	 * Remove a stored callback for a method or event for a player.
	 *
	 * @param {Player} player The player object.
	 * @param {string} name The method or event name
	 * @param {function} [callback] The specific callback to remove.
	 * @return {boolean} Was this the last callback?
	 */
	function removeCallback(player, name, callback) {
	  var playerCallbacks = callbackMap.get(player.element) || {};
	  if (!playerCallbacks[name]) {
	    return true;
	  }

	  // If no callback is passed, remove all callbacks for the event
	  if (!callback) {
	    playerCallbacks[name] = [];
	    callbackMap.set(player.element, playerCallbacks);
	    return true;
	  }
	  var index = playerCallbacks[name].indexOf(callback);
	  if (index !== -1) {
	    playerCallbacks[name].splice(index, 1);
	  }
	  callbackMap.set(player.element, playerCallbacks);
	  return playerCallbacks[name] && playerCallbacks[name].length === 0;
	}

	/**
	 * Return the first stored callback for a player and event or method.
	 *
	 * @param {Player} player The player object.
	 * @param {string} name The method or event name.
	 * @return {function} The callback, or false if there were none
	 */
	function shiftCallbacks(player, name) {
	  var playerCallbacks = getCallbacks(player, name);
	  if (playerCallbacks.length < 1) {
	    return false;
	  }
	  var callback = playerCallbacks.shift();
	  removeCallback(player, name, callback);
	  return callback;
	}

	/**
	 * Move callbacks associated with an element to another element.
	 *
	 * @param {HTMLElement} oldElement The old element.
	 * @param {HTMLElement} newElement The new element.
	 * @return {void}
	 */
	function swapCallbacks(oldElement, newElement) {
	  var playerCallbacks = callbackMap.get(oldElement);
	  callbackMap.set(newElement, playerCallbacks);
	  callbackMap.delete(oldElement);
	}

	/**
	 * @module lib/postmessage
	 */

	/**
	 * Parse a message received from postMessage.
	 *
	 * @param {*} data The data received from postMessage.
	 * @return {object}
	 */
	function parseMessageData(data) {
	  if (typeof data === 'string') {
	    try {
	      data = JSON.parse(data);
	    } catch (error) {
	      // If the message cannot be parsed, throw the error as a warning
	      console.warn(error);
	      return {};
	    }
	  }
	  return data;
	}

	/**
	 * Post a message to the specified target.
	 *
	 * @param {Player} player The player object to use.
	 * @param {string} method The API method to call.
	 * @param {string|number|object|Array|undefined} params The parameters to send to the player.
	 * @return {void}
	 */
	function postMessage(player, method, params) {
	  if (!player.element.contentWindow || !player.element.contentWindow.postMessage) {
	    return;
	  }
	  var message = {
	    method: method
	  };
	  if (params !== undefined) {
	    message.value = params;
	  }

	  // IE 8 and 9 do not support passing messages, so stringify them
	  var ieVersion = parseFloat(navigator.userAgent.toLowerCase().replace(/^.*msie (\d+).*$/, '$1'));
	  if (ieVersion >= 8 && ieVersion < 10) {
	    message = JSON.stringify(message);
	  }
	  player.element.contentWindow.postMessage(message, player.origin);
	}

	/**
	 * Parse the data received from a message event.
	 *
	 * @param {Player} player The player that received the message.
	 * @param {(Object|string)} data The message data. Strings will be parsed into JSON.
	 * @return {void}
	 */
	function processData(player, data) {
	  data = parseMessageData(data);
	  var callbacks = [];
	  var param;
	  if (data.event) {
	    if (data.event === 'error') {
	      var promises = getCallbacks(player, data.data.method);
	      promises.forEach(function (promise) {
	        var error = new Error(data.data.message);
	        error.name = data.data.name;
	        promise.reject(error);
	        removeCallback(player, data.data.method, promise);
	      });
	    }
	    callbacks = getCallbacks(player, "event:".concat(data.event));
	    param = data.data;
	  } else if (data.method) {
	    var callback = shiftCallbacks(player, data.method);
	    if (callback) {
	      callbacks.push(callback);
	      param = data.value;
	    }
	  }
	  callbacks.forEach(function (callback) {
	    try {
	      if (typeof callback === 'function') {
	        callback.call(player, param);
	        return;
	      }
	      callback.resolve(param);
	    } catch (e) {
	      // empty
	    }
	  });
	}

	/**
	 * @module lib/embed
	 */
	var oEmbedParameters = ['airplay', 'audio_tracks', 'audiotrack', 'autopause', 'autoplay', 'background', 'byline', 'cc', 'chapter_id', 'chapters', 'chromecast', 'color', 'colors', 'controls', 'dnt', 'end_time', 'fullscreen', 'height', 'id', 'initial_quality', 'interactive_params', 'keyboard', 'loop', 'maxheight', 'max_quality', 'maxwidth', 'min_quality', 'muted', 'play_button_position', 'playsinline', 'portrait', 'preload', 'progress_bar', 'quality', 'quality_selector', 'responsive', 'skipping_forward', 'speed', 'start_time', 'texttrack', 'thumbnail_id', 'title', 'transcript', 'transparent', 'unmute_button', 'url', 'vimeo_logo', 'volume', 'watch_full_video', 'width'];

	/**
	 * Get the 'data-vimeo'-prefixed attributes from an element as an object.
	 *
	 * @param {HTMLElement} element The element.
	 * @param {Object} [defaults={}] The default values to use.
	 * @return {Object<string, string>}
	 */
	function getOEmbedParameters(element) {
	  var defaults = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
	  return oEmbedParameters.reduce(function (params, param) {
	    var value = element.getAttribute("data-vimeo-".concat(param));
	    if (value || value === '') {
	      params[param] = value === '' ? 1 : value;
	    }
	    return params;
	  }, defaults);
	}

	/**
	 * Create an embed from oEmbed data inside an element.
	 *
	 * @param {object} data The oEmbed data.
	 * @param {HTMLElement} element The element to put the iframe in.
	 * @return {HTMLIFrameElement} The iframe embed.
	 */
	function createEmbed(_ref, element) {
	  var html = _ref.html;
	  if (!element) {
	    throw new TypeError('An element must be provided');
	  }
	  if (element.getAttribute('data-vimeo-initialized') !== null) {
	    return element.querySelector('iframe');
	  }
	  var div = document.createElement('div');
	  div.innerHTML = html;
	  element.appendChild(div.firstChild);
	  element.setAttribute('data-vimeo-initialized', 'true');
	  return element.querySelector('iframe');
	}

	/**
	 * Make an oEmbed call for the specified URL.
	 *
	 * @param {string} videoUrl The vimeo.com url for the video.
	 * @param {Object} [params] Parameters to pass to oEmbed.
	 * @param {HTMLElement} element The element.
	 * @return {Promise}
	 */
	function getOEmbedData(videoUrl) {
	  var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
	  var element = arguments.length > 2 ? arguments[2] : undefined;
	  return new Promise(function (resolve, reject) {
	    if (!isVimeoUrl(videoUrl)) {
	      throw new TypeError("\u201C".concat(videoUrl, "\u201D is not a vimeo.com url."));
	    }
	    var domain = getOembedDomain(videoUrl);
	    var url = "https://".concat(domain, "/api/oembed.json?url=").concat(encodeURIComponent(videoUrl));
	    for (var param in params) {
	      if (params.hasOwnProperty(param)) {
	        url += "&".concat(param, "=").concat(encodeURIComponent(params[param]));
	      }
	    }
	    var xhr = 'XDomainRequest' in window ? new XDomainRequest() : new XMLHttpRequest();
	    xhr.open('GET', url, true);
	    xhr.onload = function () {
	      if (xhr.status === 404) {
	        reject(new Error("\u201C".concat(videoUrl, "\u201D was not found.")));
	        return;
	      }
	      if (xhr.status === 403) {
	        reject(new Error("\u201C".concat(videoUrl, "\u201D is not embeddable.")));
	        return;
	      }
	      try {
	        var json = JSON.parse(xhr.responseText);
	        // Check api response for 403 on oembed
	        if (json.domain_status_code === 403) {
	          // We still want to create the embed to give users visual feedback
	          createEmbed(json, element);
	          reject(new Error("\u201C".concat(videoUrl, "\u201D is not embeddable.")));
	          return;
	        }
	        resolve(json);
	      } catch (error) {
	        reject(error);
	      }
	    };
	    xhr.onerror = function () {
	      var status = xhr.status ? " (".concat(xhr.status, ")") : '';
	      reject(new Error("There was an error fetching the embed code from Vimeo".concat(status, ".")));
	    };
	    xhr.send();
	  });
	}

	/**
	 * Initialize all embeds within a specific element
	 *
	 * @param {HTMLElement} [parent=document] The parent element.
	 * @return {void}
	 */
	function initializeEmbeds() {
	  var parent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : document;
	  var elements = [].slice.call(parent.querySelectorAll('[data-vimeo-id], [data-vimeo-url]'));
	  var handleError = function handleError(error) {
	    if ('console' in window && console.error) {
	      console.error("There was an error creating an embed: ".concat(error));
	    }
	  };
	  elements.forEach(function (element) {
	    try {
	      // Skip any that have data-vimeo-defer
	      if (element.getAttribute('data-vimeo-defer') !== null) {
	        return;
	      }
	      var params = getOEmbedParameters(element);
	      var url = getVimeoUrl(params);
	      getOEmbedData(url, params, element).then(function (data) {
	        return createEmbed(data, element);
	      }).catch(handleError);
	    } catch (error) {
	      handleError(error);
	    }
	  });
	}

	/**
	 * Resize embeds when messaged by the player.
	 *
	 * @param {HTMLElement} [parent=document] The parent element.
	 * @return {void}
	 */
	function resizeEmbeds() {
	  var parent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : document;
	  // Prevent execution if users include the player.js script multiple times.
	  if (window.VimeoPlayerResizeEmbeds_) {
	    return;
	  }
	  window.VimeoPlayerResizeEmbeds_ = true;
	  var onMessage = function onMessage(event) {
	    if (!isVimeoUrl(event.origin)) {
	      return;
	    }

	    // 'spacechange' is fired only on embeds with cards
	    if (!event.data || event.data.event !== 'spacechange') {
	      return;
	    }
	    var senderIFrame = event.source ? findIframeBySourceWindow(event.source, parent) : null;
	    if (senderIFrame) {
	      // Change padding-bottom of the enclosing div to accommodate
	      // card carousel without distorting aspect ratio
	      var space = senderIFrame.parentElement;
	      space.style.paddingBottom = "".concat(event.data.data[0].bottom, "px");
	    }
	  };
	  window.addEventListener('message', onMessage);
	}

	/**
	 * Add chapters to existing metadata for Google SEO
	 *
	 * @param {HTMLElement} [parent=document] The parent element.
	 * @return {void}
	 */
	function initAppendVideoMetadata() {
	  var parent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : document;
	  //  Prevent execution if users include the player.js script multiple times.
	  if (window.VimeoSeoMetadataAppended) {
	    return;
	  }
	  window.VimeoSeoMetadataAppended = true;
	  var onMessage = function onMessage(event) {
	    if (!isVimeoUrl(event.origin)) {
	      return;
	    }
	    var data = parseMessageData(event.data);
	    if (!data || data.event !== 'ready') {
	      return;
	    }
	    var senderIFrame = event.source ? findIframeBySourceWindow(event.source, parent) : null;

	    // Initiate appendVideoMetadata if iframe is a Vimeo embed
	    if (senderIFrame && isVimeoEmbed(senderIFrame.src)) {
	      var player = new Player(senderIFrame);
	      player.callMethod('appendVideoMetadata', window.location.href);
	    }
	  };
	  window.addEventListener('message', onMessage);
	}

	/**
	 * Seek to time indicated by vimeo_t query parameter if present in URL
	 *
	 * @param {HTMLElement} [parent=document] The parent element.
	 * @return {void}
	 */
	function checkUrlTimeParam() {
	  var parent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : document;
	  //  Prevent execution if users include the player.js script multiple times.
	  if (window.VimeoCheckedUrlTimeParam) {
	    return;
	  }
	  window.VimeoCheckedUrlTimeParam = true;
	  var handleError = function handleError(error) {
	    if ('console' in window && console.error) {
	      console.error("There was an error getting video Id: ".concat(error));
	    }
	  };
	  var onMessage = function onMessage(event) {
	    if (!isVimeoUrl(event.origin)) {
	      return;
	    }
	    var data = parseMessageData(event.data);
	    if (!data || data.event !== 'ready') {
	      return;
	    }
	    var senderIFrame = event.source ? findIframeBySourceWindow(event.source, parent) : null;
	    if (senderIFrame && isVimeoEmbed(senderIFrame.src)) {
	      var player = new Player(senderIFrame);
	      player.getVideoId().then(function (videoId) {
	        var matches = new RegExp("[?&]vimeo_t_".concat(videoId, "=([^&#]*)")).exec(window.location.href);
	        if (matches && matches[1]) {
	          var sec = decodeURI(matches[1]);
	          player.setCurrentTime(sec);
	        }
	        return;
	      }).catch(handleError);
	    }
	  };
	  window.addEventListener('message', onMessage);
	}

	/**
	 * Updates iframe embeds to support DRM content playback by adding the 'encrypted-media' permission
	 * to the iframe's allow attribute when DRM initialization fails. This function acts as a fallback
	 * mechanism to enable playback of DRM-protected content in embeds that weren't properly configured.
	 *
	 * @return {void}
	 */
	function updateDRMEmbeds() {
	  if (window.VimeoDRMEmbedsUpdated) {
	    return;
	  }
	  window.VimeoDRMEmbedsUpdated = true;

	  /**
	   * Handle message events for DRM initialization failures
	   * @param {MessageEvent} event - The message event from the iframe
	   */
	  var onMessage = function onMessage(event) {
	    if (!isVimeoUrl(event.origin)) {
	      return;
	    }
	    var data = parseMessageData(event.data);
	    if (!data || data.event !== 'drminitfailed') {
	      return;
	    }
	    var senderIFrame = event.source ? findIframeBySourceWindow(event.source) : null;
	    if (!senderIFrame) {
	      return;
	    }
	    var currentAllow = senderIFrame.getAttribute('allow') || '';
	    var allowSupportsDRM = currentAllow.includes('encrypted-media');
	    if (!allowSupportsDRM) {
	      // For DRM playback to successfully occur, the iframe `allow` attribute must include 'encrypted-media'.
	      // If the video requires DRM but doesn't have the attribute, we try to add on behalf of the embed owner
	      // as a temporary measure to enable playback until they're able to update their embeds.
	      senderIFrame.setAttribute('allow', "".concat(currentAllow, "; encrypted-media"));
	      var currentUrl = new URL(senderIFrame.getAttribute('src'));

	      // Adding this forces the embed to reload once `allow` has been updated with `encrypted-media`.
	      currentUrl.searchParams.set('forcereload', 'drm');
	      senderIFrame.setAttribute('src', currentUrl.toString());
	      return;
	    }
	  };
	  window.addEventListener('message', onMessage);
	}

	/* MIT License

	Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (sindresorhus.com)

	Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

	The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

	THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
	Terms */

	function initializeScreenfull() {
	  var fn = function () {
	    var val;
	    var fnMap = [['requestFullscreen', 'exitFullscreen', 'fullscreenElement', 'fullscreenEnabled', 'fullscreenchange', 'fullscreenerror'],
	    // New WebKit
	    ['webkitRequestFullscreen', 'webkitExitFullscreen', 'webkitFullscreenElement', 'webkitFullscreenEnabled', 'webkitfullscreenchange', 'webkitfullscreenerror'],
	    // Old WebKit
	    ['webkitRequestFullScreen', 'webkitCancelFullScreen', 'webkitCurrentFullScreenElement', 'webkitCancelFullScreen', 'webkitfullscreenchange', 'webkitfullscreenerror'], ['mozRequestFullScreen', 'mozCancelFullScreen', 'mozFullScreenElement', 'mozFullScreenEnabled', 'mozfullscreenchange', 'mozfullscreenerror'], ['msRequestFullscreen', 'msExitFullscreen', 'msFullscreenElement', 'msFullscreenEnabled', 'MSFullscreenChange', 'MSFullscreenError']];
	    var i = 0;
	    var l = fnMap.length;
	    var ret = {};
	    for (; i < l; i++) {
	      val = fnMap[i];
	      if (val && val[1] in document) {
	        for (i = 0; i < val.length; i++) {
	          ret[fnMap[0][i]] = val[i];
	        }
	        return ret;
	      }
	    }
	    return false;
	  }();
	  var eventNameMap = {
	    fullscreenchange: fn.fullscreenchange,
	    fullscreenerror: fn.fullscreenerror
	  };
	  var screenfull = {
	    request: function request(element) {
	      return new Promise(function (resolve, reject) {
	        var onFullScreenEntered = function onFullScreenEntered() {
	          screenfull.off('fullscreenchange', onFullScreenEntered);
	          resolve();
	        };
	        screenfull.on('fullscreenchange', onFullScreenEntered);
	        element = element || document.documentElement;
	        var returnPromise = element[fn.requestFullscreen]();
	        if (returnPromise instanceof Promise) {
	          returnPromise.then(onFullScreenEntered).catch(reject);
	        }
	      });
	    },
	    exit: function exit() {
	      return new Promise(function (resolve, reject) {
	        if (!screenfull.isFullscreen) {
	          resolve();
	          return;
	        }
	        var onFullScreenExit = function onFullScreenExit() {
	          screenfull.off('fullscreenchange', onFullScreenExit);
	          resolve();
	        };
	        screenfull.on('fullscreenchange', onFullScreenExit);
	        var returnPromise = document[fn.exitFullscreen]();
	        if (returnPromise instanceof Promise) {
	          returnPromise.then(onFullScreenExit).catch(reject);
	        }
	      });
	    },
	    on: function on(event, callback) {
	      var eventName = eventNameMap[event];
	      if (eventName) {
	        document.addEventListener(eventName, callback);
	      }
	    },
	    off: function off(event, callback) {
	      var eventName = eventNameMap[event];
	      if (eventName) {
	        document.removeEventListener(eventName, callback);
	      }
	    }
	  };
	  Object.defineProperties(screenfull, {
	    isFullscreen: {
	      get: function get() {
	        return Boolean(document[fn.fullscreenElement]);
	      }
	    },
	    element: {
	      enumerable: true,
	      get: function get() {
	        return document[fn.fullscreenElement];
	      }
	    },
	    isEnabled: {
	      enumerable: true,
	      get: function get() {
	        // Coerce to boolean in case of old WebKit
	        return Boolean(document[fn.fullscreenEnabled]);
	      }
	    }
	  });
	  return screenfull;
	}

	/** @typedef {import('./timing-src-connector.types').PlayerControls} PlayerControls */
	/** @typedef {import('timing-object').ITimingObject} TimingObject */
	/** @typedef {import('./timing-src-connector.types').TimingSrcConnectorOptions} TimingSrcConnectorOptions */
	/** @typedef {(msg: string) => any} Logger */
	/** @typedef {import('timing-object').TConnectionState} TConnectionState */

	/**
	 * @type {TimingSrcConnectorOptions}
	 *
	 * For details on these properties and their effects, see the typescript definition referenced above.
	 */
	var defaultOptions = {
	  role: 'viewer',
	  autoPlayMuted: true,
	  allowedDrift: 0.3,
	  maxAllowedDrift: 1,
	  minCheckInterval: 0.1,
	  maxRateAdjustment: 0.2,
	  maxTimeToCatchUp: 1
	};

	/**
	 * There's a proposed W3C spec for the Timing Object which would introduce a new set of APIs that would simplify time-synchronization tasks for browser applications.
	 *
	 * Proposed spec: https://webtiming.github.io/timingobject/
	 * V3 Spec: https://timingsrc.readthedocs.io/en/latest/
	 * Demuxed talk: https://www.youtube.com/watch?v=cZSjDaGDmX8
	 *
	 * This class makes it easy to connect Vimeo.Player to a provided TimingObject via Vimeo.Player.setTimingSrc(myTimingObject, options) and the synchronization will be handled automatically.
	 *
	 * There are 5 general responsibilities in TimingSrcConnector:
	 *
	 * 1. `updatePlayer()` which sets the player's currentTime, playbackRate and pause/play state based on current state of the TimingObject.
	 * 2. `updateTimingObject()` which sets the TimingObject's position and velocity from the player's state.
	 * 3. `playerUpdater` which listens for change events on the TimingObject and will respond by calling updatePlayer.
	 * 4. `timingObjectUpdater` which listens to the player events of seeked, play and pause and will respond by calling `updateTimingObject()`.
	 * 5. `maintainPlaybackPosition` this is code that constantly monitors the player to make sure it's always in sync with the TimingObject. This is needed because videos will generally not play with precise time accuracy and there will be some drift which becomes more noticeable over longer periods (as noted in the timing-object spec). More details on this method below.
	 */
	var TimingSrcConnector = /*#__PURE__*/function (_EventTarget) {
	  _inherits(TimingSrcConnector, _EventTarget);
	  var _super = _createSuper(TimingSrcConnector);
	  /**
	   * @param {PlayerControls} player
	   * @param {TimingObject} timingObject
	   * @param {TimingSrcConnectorOptions} options
	   * @param {Logger} logger
	   */
	  function TimingSrcConnector(_player, timingObject) {
	    var _this;
	    var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
	    var logger = arguments.length > 3 ? arguments[3] : undefined;
	    _classCallCheck(this, TimingSrcConnector);
	    _this = _super.call(this);
	    _defineProperty(_assertThisInitialized(_this), "logger", void 0);
	    _defineProperty(_assertThisInitialized(_this), "speedAdjustment", 0);
	    /**
	     * @param {PlayerControls} player
	     * @param {number} newAdjustment
	     * @return {Promise<void>}
	     */
	    _defineProperty(_assertThisInitialized(_this), "adjustSpeed", /*#__PURE__*/function () {
	      var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(player, newAdjustment) {
	        var newPlaybackRate;
	        return _regeneratorRuntime().wrap(function _callee$(_context) {
	          while (1) switch (_context.prev = _context.next) {
	            case 0:
	              if (!(_this.speedAdjustment === newAdjustment)) {
	                _context.next = 2;
	                break;
	              }
	              return _context.abrupt("return");
	            case 2:
	              _context.next = 4;
	              return player.getPlaybackRate();
	            case 4:
	              _context.t0 = _context.sent;
	              _context.t1 = _this.speedAdjustment;
	              _context.t2 = _context.t0 - _context.t1;
	              _context.t3 = newAdjustment;
	              newPlaybackRate = _context.t2 + _context.t3;
	              _this.log("New playbackRate:  ".concat(newPlaybackRate));
	              _context.next = 12;
	              return player.setPlaybackRate(newPlaybackRate);
	            case 12:
	              _this.speedAdjustment = newAdjustment;
	            case 13:
	            case "end":
	              return _context.stop();
	          }
	        }, _callee);
	      }));
	      return function (_x, _x2) {
	        return _ref.apply(this, arguments);
	      };
	    }());
	    _this.logger = logger;
	    _this.init(timingObject, _player, _objectSpread2(_objectSpread2({}, defaultOptions), options));
	    return _this;
	  }
	  _createClass(TimingSrcConnector, [{
	    key: "disconnect",
	    value: function disconnect() {
	      this.dispatchEvent(new Event('disconnect'));
	    }

	    /**
	     * @param {TimingObject} timingObject
	     * @param {PlayerControls} player
	     * @param {TimingSrcConnectorOptions} options
	     * @return {Promise<void>}
	     */
	  }, {
	    key: "init",
	    value: function () {
	      var _init = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(timingObject, player, options) {
	        var _this2 = this;
	        var playerUpdater, positionSync, timingObjectUpdater;
	        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
	          while (1) switch (_context2.prev = _context2.next) {
	            case 0:
	              _context2.next = 2;
	              return this.waitForTOReadyState(timingObject, 'open');
	            case 2:
	              if (!(options.role === 'viewer')) {
	                _context2.next = 10;
	                break;
	              }
	              _context2.next = 5;
	              return this.updatePlayer(timingObject, player, options);
	            case 5:
	              playerUpdater = subscribe(timingObject, 'change', function () {
	                return _this2.updatePlayer(timingObject, player, options);
	              });
	              positionSync = this.maintainPlaybackPosition(timingObject, player, options);
	              this.addEventListener('disconnect', function () {
	                positionSync.cancel();
	                playerUpdater.cancel();
	              });
	              _context2.next = 14;
	              break;
	            case 10:
	              _context2.next = 12;
	              return this.updateTimingObject(timingObject, player);
	            case 12:
	              timingObjectUpdater = subscribe(player, ['seeked', 'play', 'pause', 'ratechange'], function () {
	                return _this2.updateTimingObject(timingObject, player);
	              }, 'on', 'off');
	              this.addEventListener('disconnect', function () {
	                return timingObjectUpdater.cancel();
	              });
	            case 14:
	            case "end":
	              return _context2.stop();
	          }
	        }, _callee2, this);
	      }));
	      function init(_x3, _x4, _x5) {
	        return _init.apply(this, arguments);
	      }
	      return init;
	    }()
	    /**
	     * Sets the TimingObject's state to reflect that of the player
	     *
	     * @param {TimingObject} timingObject
	     * @param {PlayerControls} player
	     * @return {Promise<void>}
	     */
	  }, {
	    key: "updateTimingObject",
	    value: function () {
	      var _updateTimingObject = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(timingObject, player) {
	        var _yield$Promise$all, _yield$Promise$all2, position, isPaused, playbackRate;
	        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
	          while (1) switch (_context3.prev = _context3.next) {
	            case 0:
	              _context3.next = 2;
	              return Promise.all([player.getCurrentTime(), player.getPaused(), player.getPlaybackRate()]);
	            case 2:
	              _yield$Promise$all = _context3.sent;
	              _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 3);
	              position = _yield$Promise$all2[0];
	              isPaused = _yield$Promise$all2[1];
	              playbackRate = _yield$Promise$all2[2];
	              timingObject.update({
	                position: position,
	                velocity: isPaused ? 0 : playbackRate
	              });
	            case 8:
	            case "end":
	              return _context3.stop();
	          }
	        }, _callee3);
	      }));
	      function updateTimingObject(_x6, _x7) {
	        return _updateTimingObject.apply(this, arguments);
	      }
	      return updateTimingObject;
	    }()
	    /**
	     * Sets the player's timing state to reflect that of the TimingObject
	     *
	     * @param {TimingObject} timingObject
	     * @param {PlayerControls} player
	     * @param {TimingSrcConnectorOptions} options
	     * @return {Promise<void>}
	     */
	  }, {
	    key: "updatePlayer",
	    value: function () {
	      var _updatePlayer = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5(timingObject, player, options) {
	        var _timingObject$query, position, velocity;
	        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
	          while (1) switch (_context5.prev = _context5.next) {
	            case 0:
	              _timingObject$query = timingObject.query(), position = _timingObject$query.position, velocity = _timingObject$query.velocity;
	              if (typeof position === 'number') {
	                player.setCurrentTime(position);
	              }
	              if (!(typeof velocity === 'number')) {
	                _context5.next = 25;
	                break;
	              }
	              if (!(velocity === 0)) {
	                _context5.next = 11;
	                break;
	              }
	              _context5.next = 6;
	              return player.getPaused();
	            case 6:
	              _context5.t0 = _context5.sent;
	              if (!(_context5.t0 === false)) {
	                _context5.next = 9;
	                break;
	              }
	              player.pause();
	            case 9:
	              _context5.next = 25;
	              break;
	            case 11:
	              if (!(velocity > 0)) {
	                _context5.next = 25;
	                break;
	              }
	              _context5.next = 14;
	              return player.getPaused();
	            case 14:
	              _context5.t1 = _context5.sent;
	              if (!(_context5.t1 === true)) {
	                _context5.next = 19;
	                break;
	              }
	              _context5.next = 18;
	              return player.play().catch( /*#__PURE__*/function () {
	                var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4(err) {
	                  return _regeneratorRuntime().wrap(function _callee4$(_context4) {
	                    while (1) switch (_context4.prev = _context4.next) {
	                      case 0:
	                        if (!(err.name === 'NotAllowedError' && options.autoPlayMuted)) {
	                          _context4.next = 5;
	                          break;
	                        }
	                        _context4.next = 3;
	                        return player.setMuted(true);
	                      case 3:
	                        _context4.next = 5;
	                        return player.play().catch(function (err2) {
	                          return console.error('Couldn\'t play the video from TimingSrcConnector. Error:', err2);
	                        });
	                      case 5:
	                      case "end":
	                        return _context4.stop();
	                    }
	                  }, _callee4);
	                }));
	                return function (_x11) {
	                  return _ref2.apply(this, arguments);
	                };
	              }());
	            case 18:
	              this.updatePlayer(timingObject, player, options);
	            case 19:
	              _context5.next = 21;
	              return player.getPlaybackRate();
	            case 21:
	              _context5.t2 = _context5.sent;
	              _context5.t3 = velocity;
	              if (!(_context5.t2 !== _context5.t3)) {
	                _context5.next = 25;
	                break;
	              }
	              player.setPlaybackRate(velocity);
	            case 25:
	            case "end":
	              return _context5.stop();
	          }
	        }, _callee5, this);
	      }));
	      function updatePlayer(_x8, _x9, _x10) {
	        return _updatePlayer.apply(this, arguments);
	      }
	      return updatePlayer;
	    }()
	    /**
	     * Since video players do not play with 100% time precision, we need to closely monitor
	     * our player to be sure it remains in sync with the TimingObject.
	     *
	     * If out of sync, we use the current conditions and the options provided to determine
	     * whether to re-sync via setting currentTime or adjusting the playbackRate
	     *
	     * @param {TimingObject} timingObject
	     * @param {PlayerControls} player
	     * @param {TimingSrcConnectorOptions} options
	     * @return {{cancel: (function(): void)}}
	     */
	  }, {
	    key: "maintainPlaybackPosition",
	    value: function maintainPlaybackPosition(timingObject, player, options) {
	      var _this3 = this;
	      var allowedDrift = options.allowedDrift,
	        maxAllowedDrift = options.maxAllowedDrift,
	        minCheckInterval = options.minCheckInterval,
	        maxRateAdjustment = options.maxRateAdjustment,
	        maxTimeToCatchUp = options.maxTimeToCatchUp;
	      var syncInterval = Math.min(maxTimeToCatchUp, Math.max(minCheckInterval, maxAllowedDrift)) * 1000;
	      var check = /*#__PURE__*/function () {
	        var _ref3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
	          var diff, diffAbs, min, max, adjustment;
	          return _regeneratorRuntime().wrap(function _callee6$(_context6) {
	            while (1) switch (_context6.prev = _context6.next) {
	              case 0:
	                _context6.t0 = timingObject.query().velocity === 0;
	                if (_context6.t0) {
	                  _context6.next = 6;
	                  break;
	                }
	                _context6.next = 4;
	                return player.getPaused();
	              case 4:
	                _context6.t1 = _context6.sent;
	                _context6.t0 = _context6.t1 === true;
	              case 6:
	                if (!_context6.t0) {
	                  _context6.next = 8;
	                  break;
	                }
	                return _context6.abrupt("return");
	              case 8:
	                _context6.t2 = timingObject.query().position;
	                _context6.next = 11;
	                return player.getCurrentTime();
	              case 11:
	                _context6.t3 = _context6.sent;
	                diff = _context6.t2 - _context6.t3;
	                diffAbs = Math.abs(diff);
	                _this3.log("Drift: ".concat(diff));
	                if (!(diffAbs > maxAllowedDrift)) {
	                  _context6.next = 22;
	                  break;
	                }
	                _context6.next = 18;
	                return _this3.adjustSpeed(player, 0);
	              case 18:
	                player.setCurrentTime(timingObject.query().position);
	                _this3.log('Resync by currentTime');
	                _context6.next = 29;
	                break;
	              case 22:
	                if (!(diffAbs > allowedDrift)) {
	                  _context6.next = 29;
	                  break;
	                }
	                min = diffAbs / maxTimeToCatchUp;
	                max = maxRateAdjustment;
	                adjustment = min < max ? (max - min) / 2 : max;
	                _context6.next = 28;
	                return _this3.adjustSpeed(player, adjustment * Math.sign(diff));
	              case 28:
	                _this3.log('Resync by playbackRate');
	              case 29:
	              case "end":
	                return _context6.stop();
	            }
	          }, _callee6);
	        }));
	        return function check() {
	          return _ref3.apply(this, arguments);
	        };
	      }();
	      var interval = setInterval(function () {
	        return check();
	      }, syncInterval);
	      return {
	        cancel: function cancel() {
	          return clearInterval(interval);
	        }
	      };
	    }

	    /**
	     * @param {string} msg
	     */
	  }, {
	    key: "log",
	    value: function log(msg) {
	      var _this$logger;
	      (_this$logger = this.logger) === null || _this$logger === void 0 ? void 0 : _this$logger.call(this, "TimingSrcConnector: ".concat(msg));
	    }
	  }, {
	    key: "waitForTOReadyState",
	    value:
	    /**
	     * @param {TimingObject} timingObject
	     * @param {TConnectionState} state
	     * @return {Promise<void>}
	     */
	    function waitForTOReadyState(timingObject, state) {
	      return new Promise(function (resolve) {
	        var check = function check() {
	          if (timingObject.readyState === state) {
	            resolve();
	          } else {
	            timingObject.addEventListener('readystatechange', check, {
	              once: true
	            });
	          }
	        };
	        check();
	      });
	    }
	  }]);
	  return TimingSrcConnector;
	}( /*#__PURE__*/_wrapNativeSuper(EventTarget));

	var playerMap = new WeakMap();
	var readyMap = new WeakMap();
	var screenfull = {};
	var Player = /*#__PURE__*/function () {
	  /**
	   * Create a Player.
	   *
	   * @param {(HTMLIFrameElement|HTMLElement|string|jQuery)} element A reference to the Vimeo
	   *        player iframe, and id, or a jQuery object.
	   * @param {object} [options] oEmbed parameters to use when creating an embed in the element.
	   * @return {Player}
	   */
	  function Player(element) {
	    var _this = this;
	    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
	    _classCallCheck(this, Player);
	    /* global jQuery */
	    if (window.jQuery && element instanceof jQuery) {
	      if (element.length > 1 && window.console && console.warn) {
	        console.warn('A jQuery object with multiple elements was passed, using the first element.');
	      }
	      element = element[0];
	    }

	    // Find an element by ID
	    if (typeof document !== 'undefined' && typeof element === 'string') {
	      element = document.getElementById(element);
	    }

	    // Not an element!
	    if (!isDomElement(element)) {
	      throw new TypeError('You must pass either a valid element or a valid id.');
	    }

	    // Already initialized an embed in this div, so grab the iframe
	    if (element.nodeName !== 'IFRAME') {
	      var iframe = element.querySelector('iframe');
	      if (iframe) {
	        element = iframe;
	      }
	    }

	    // iframe url is not a Vimeo url
	    if (element.nodeName === 'IFRAME' && !isVimeoUrl(element.getAttribute('src') || '')) {
	      throw new Error('The player element passed isn’t a Vimeo embed.');
	    }

	    // If there is already a player object in the map, return that
	    if (playerMap.has(element)) {
	      return playerMap.get(element);
	    }
	    this._window = element.ownerDocument.defaultView;
	    this.element = element;
	    this.origin = '*';
	    var readyPromise = new npo_src(function (resolve, reject) {
	      _this._onMessage = function (event) {
	        if (!isVimeoUrl(event.origin) || _this.element.contentWindow !== event.source) {
	          return;
	        }
	        if (_this.origin === '*') {
	          _this.origin = event.origin;
	        }
	        var data = parseMessageData(event.data);
	        var isError = data && data.event === 'error';
	        var isReadyError = isError && data.data && data.data.method === 'ready';
	        if (isReadyError) {
	          var error = new Error(data.data.message);
	          error.name = data.data.name;
	          reject(error);
	          return;
	        }
	        var isReadyEvent = data && data.event === 'ready';
	        var isPingResponse = data && data.method === 'ping';
	        if (isReadyEvent || isPingResponse) {
	          _this.element.setAttribute('data-ready', 'true');
	          resolve();
	          return;
	        }
	        processData(_this, data);
	      };
	      _this._window.addEventListener('message', _this._onMessage);
	      if (_this.element.nodeName !== 'IFRAME') {
	        var params = getOEmbedParameters(element, options);
	        var url = getVimeoUrl(params);
	        getOEmbedData(url, params, element).then(function (data) {
	          var iframe = createEmbed(data, element);
	          // Overwrite element with the new iframe,
	          // but store reference to the original element
	          _this.element = iframe;
	          _this._originalElement = element;
	          swapCallbacks(element, iframe);
	          playerMap.set(_this.element, _this);
	          return data;
	        }).catch(reject);
	      }
	    });

	    // Store a copy of this Player in the map
	    readyMap.set(this, readyPromise);
	    playerMap.set(this.element, this);

	    // Send a ping to the iframe so the ready promise will be resolved if
	    // the player is already ready.
	    if (this.element.nodeName === 'IFRAME') {
	      postMessage(this, 'ping');
	    }
	    if (screenfull.isEnabled) {
	      var exitFullscreen = function exitFullscreen() {
	        return screenfull.exit();
	      };
	      this.fullscreenchangeHandler = function () {
	        if (screenfull.isFullscreen) {
	          storeCallback(_this, 'event:exitFullscreen', exitFullscreen);
	        } else {
	          removeCallback(_this, 'event:exitFullscreen', exitFullscreen);
	        }
	        // eslint-disable-next-line
	        _this.ready().then(function () {
	          postMessage(_this, 'fullscreenchange', screenfull.isFullscreen);
	        });
	      };
	      screenfull.on('fullscreenchange', this.fullscreenchangeHandler);
	    }
	    return this;
	  }

	  /**
	   * Check to see if the URL is a Vimeo URL.
	   *
	   * @param {string} url The URL string.
	   * @return {boolean}
	   */
	  _createClass(Player, [{
	    key: "callMethod",
	    value:
	    /**
	     * Get a promise for a method.
	     *
	     * @param {string} name The API method to call.
	     * @param {...(string|number|object|Array)} args Arguments to send via postMessage.
	     * @return {Promise}
	     */
	    function callMethod(name) {
	      var _this2 = this;
	      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
	        args[_key - 1] = arguments[_key];
	      }
	      if (name === undefined || name === null) {
	        throw new TypeError('You must pass a method name.');
	      }
	      return new npo_src(function (resolve, reject) {
	        // We are storing the resolve/reject handlers to call later, so we
	        // can’t return here.
	        return _this2.ready().then(function () {
	          storeCallback(_this2, name, {
	            resolve: resolve,
	            reject: reject
	          });
	          if (args.length === 0) {
	            args = {};
	          } else if (args.length === 1) {
	            args = args[0];
	          }
	          postMessage(_this2, name, args);
	        }).catch(reject);
	      });
	    }
	    /**
	     * Get a promise for the value of a player property.
	     *
	     * @param {string} name The property name
	     * @return {Promise}
	     */
	  }, {
	    key: "get",
	    value: function get(name) {
	      var _this3 = this;
	      return new npo_src(function (resolve, reject) {
	        name = getMethodName(name, 'get');

	        // We are storing the resolve/reject handlers to call later, so we
	        // can’t return here.
	        return _this3.ready().then(function () {
	          storeCallback(_this3, name, {
	            resolve: resolve,
	            reject: reject
	          });
	          postMessage(_this3, name);
	        }).catch(reject);
	      });
	    }

	    /**
	     * Get a promise for setting the value of a player property.
	     *
	     * @param {string} name The API method to call.
	     * @param {mixed} value The value to set.
	     * @return {Promise}
	     */
	  }, {
	    key: "set",
	    value: function set(name, value) {
	      var _this4 = this;
	      return new npo_src(function (resolve, reject) {
	        name = getMethodName(name, 'set');
	        if (value === undefined || value === null) {
	          throw new TypeError('There must be a value to set.');
	        }

	        // We are storing the resolve/reject handlers to call later, so we
	        // can’t return here.
	        return _this4.ready().then(function () {
	          storeCallback(_this4, name, {
	            resolve: resolve,
	            reject: reject
	          });
	          postMessage(_this4, name, value);
	        }).catch(reject);
	      });
	    }

	    /**
	     * Add an event listener for the specified event. Will call the
	     * callback with a single parameter, `data`, that contains the data for
	     * that event.
	     *
	     * @param {string} eventName The name of the event.
	     * @param {function(*)} callback The function to call when the event fires.
	     * @return {void}
	     */
	  }, {
	    key: "on",
	    value: function on(eventName, callback) {
	      if (!eventName) {
	        throw new TypeError('You must pass an event name.');
	      }
	      if (!callback) {
	        throw new TypeError('You must pass a callback function.');
	      }
	      if (typeof callback !== 'function') {
	        throw new TypeError('The callback must be a function.');
	      }
	      var callbacks = getCallbacks(this, "event:".concat(eventName));
	      if (callbacks.length === 0) {
	        this.callMethod('addEventListener', eventName).catch(function () {
	          // Ignore the error. There will be an error event fired that
	          // will trigger the error callback if they are listening.
	        });
	      }
	      storeCallback(this, "event:".concat(eventName), callback);
	    }

	    /**
	     * Remove an event listener for the specified event. Will remove all
	     * listeners for that event if a `callback` isn’t passed, or only that
	     * specific callback if it is passed.
	     *
	     * @param {string} eventName The name of the event.
	     * @param {function} [callback] The specific callback to remove.
	     * @return {void}
	     */
	  }, {
	    key: "off",
	    value: function off(eventName, callback) {
	      if (!eventName) {
	        throw new TypeError('You must pass an event name.');
	      }
	      if (callback && typeof callback !== 'function') {
	        throw new TypeError('The callback must be a function.');
	      }
	      var lastCallback = removeCallback(this, "event:".concat(eventName), callback);

	      // If there are no callbacks left, remove the listener
	      if (lastCallback) {
	        this.callMethod('removeEventListener', eventName).catch(function (e) {
	          // Ignore the error. There will be an error event fired that
	          // will trigger the error callback if they are listening.
	        });
	      }
	    }

	    /**
	     * A promise to load a new video.
	     *
	     * @promise LoadVideoPromise
	     * @fulfill {number} The video with this id or url successfully loaded.
	     * @reject {TypeError} The id was not a number.
	     */
	    /**
	     * Load a new video into this embed. The promise will be resolved if
	     * the video is successfully loaded, or it will be rejected if it could
	     * not be loaded.
	     *
	     * @param {number|string|object} options The id of the video, the url of the video, or an object with embed options.
	     * @return {LoadVideoPromise}
	     */
	  }, {
	    key: "loadVideo",
	    value: function loadVideo(options) {
	      return this.callMethod('loadVideo', options);
	    }

	    /**
	     * A promise to perform an action when the Player is ready.
	     *
	     * @todo document errors
	     * @promise LoadVideoPromise
	     * @fulfill {void}
	     */
	    /**
	     * Trigger a function when the player iframe has initialized. You do not
	     * need to wait for `ready` to trigger to begin adding event listeners
	     * or calling other methods.
	     *
	     * @return {ReadyPromise}
	     */
	  }, {
	    key: "ready",
	    value: function ready() {
	      var readyPromise = readyMap.get(this) || new npo_src(function (resolve, reject) {
	        reject(new Error('Unknown player. Probably unloaded.'));
	      });
	      return npo_src.resolve(readyPromise);
	    }

	    /**
	     * A promise to add a cue point to the player.
	     *
	     * @promise AddCuePointPromise
	     * @fulfill {string} The id of the cue point to use for removeCuePoint.
	     * @reject {RangeError} the time was less than 0 or greater than the
	     *         video’s duration.
	     * @reject {UnsupportedError} Cue points are not supported with the current
	     *         player or browser.
	     */
	    /**
	     * Add a cue point to the player.
	     *
	     * @param {number} time The time for the cue point.
	     * @param {object} [data] Arbitrary data to be returned with the cue point.
	     * @return {AddCuePointPromise}
	     */
	  }, {
	    key: "addCuePoint",
	    value: function addCuePoint(time) {
	      var data = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
	      return this.callMethod('addCuePoint', {
	        time: time,
	        data: data
	      });
	    }

	    /**
	     * A promise to remove a cue point from the player.
	     *
	     * @promise AddCuePointPromise
	     * @fulfill {string} The id of the cue point that was removed.
	     * @reject {InvalidCuePoint} The cue point with the specified id was not
	     *         found.
	     * @reject {UnsupportedError} Cue points are not supported with the current
	     *         player or browser.
	     */
	    /**
	     * Remove a cue point from the video.
	     *
	     * @param {string} id The id of the cue point to remove.
	     * @return {RemoveCuePointPromise}
	     */
	  }, {
	    key: "removeCuePoint",
	    value: function removeCuePoint(id) {
	      return this.callMethod('removeCuePoint', id);
	    }

	    /**
	     * A representation of a text track on a video.
	     *
	     * @typedef {Object} VimeoTextTrack
	     * @property {string} language The ISO language code.
	     * @property {string} kind The kind of track it is (captions or subtitles).
	     * @property {string} label The human‐readable label for the track.
	     */
	    /**
	     * A promise to enable a text track.
	     *
	     * @promise EnableTextTrackPromise
	     * @fulfill {VimeoTextTrack} The text track that was enabled.
	     * @reject {InvalidTrackLanguageError} No track was available with the
	     *         specified language.
	     * @reject {InvalidTrackError} No track was available with the specified
	     *         language and kind.
	     */
	    /**
	     * Enable the text track with the specified language, and optionally the
	     * specified kind (captions or subtitles).
	     *
	     * When set via the API, the track language will not change the viewer’s
	     * stored preference.
	     *
	     * @param {string} language The two‐letter language code.
	     * @param {string} [kind] The kind of track to enable (captions or subtitles).
	     * @param {boolean} [showing] Whether to enable display of closed captions for enabled text track within the player.
	     * @return {EnableTextTrackPromise}
	     */
	  }, {
	    key: "enableTextTrack",
	    value: function enableTextTrack(language) {
	      var kind = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
	      var showing = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
	      if (!language) {
	        throw new TypeError('You must pass a language.');
	      }
	      return this.callMethod('enableTextTrack', {
	        language: language,
	        kind: kind,
	        showing: showing
	      });
	    }

	    /**
	     * A promise to disable the active text track.
	     *
	     * @promise DisableTextTrackPromise
	     * @fulfill {void} The track was disabled.
	     */
	    /**
	     * Disable the currently-active text track.
	     *
	     * @return {DisableTextTrackPromise}
	     */
	  }, {
	    key: "disableTextTrack",
	    value: function disableTextTrack() {
	      return this.callMethod('disableTextTrack');
	    }

	    /** @typedef {import('../types/formats.js').VimeoAudioTrack} VimeoAudioTrack */
	    /** @typedef {import('../types/formats.js').AudioLanguage} AudioLanguage */
	    /** @typedef {import('../types/formats.js').AudioKind} AudioKind */
	    /**
	     * A promise to enable an audio track.
	     *
	     * @promise SelectAudioTrackPromise
	     * @fulfill {VimeoAudioTrack} The audio track that was enabled.
	     * @reject {NoAudioTracksError} No audio exists for the video.
	     * @reject {NoAlternateAudioTracksError} No alternate audio tracks exist for the video.
	     * @reject {NoMatchingAudioTrackError} No track was available with the specified
	     *         language and kind.
	     */
	    /**
	     * Enable the audio track with the specified language, and optionally the
	     * specified kind (main, translation, descriptions, or commentary).
	     *
	     * When set via the API, the track language will not change the viewer’s
	     * stored preference.
	     *
	     * @param {AudioLanguage} language The two‐letter language code.
	     * @param {AudioKind} [kind] The kind of track to enable (main, translation, descriptions, commentary).
	     * @return {SelectAudioTrackPromise}
	     */
	  }, {
	    key: "selectAudioTrack",
	    value: function selectAudioTrack(language, kind) {
	      if (!language) {
	        throw new TypeError('You must pass a language.');
	      }
	      return this.callMethod('selectAudioTrack', {
	        language: language,
	        kind: kind
	      });
	    }

	    /**
	     * Enable the main audio track for the video.
	     *
	     * @return {SelectAudioTrackPromise}
	     */
	  }, {
	    key: "selectDefaultAudioTrack",
	    value: function selectDefaultAudioTrack() {
	      return this.callMethod('selectDefaultAudioTrack');
	    }

	    /**
	     * A promise to pause the video.
	     *
	     * @promise PausePromise
	     * @fulfill {void} The video was paused.
	     */
	    /**
	     * Pause the video if it’s playing.
	     *
	     * @return {PausePromise}
	     */
	  }, {
	    key: "pause",
	    value: function pause() {
	      return this.callMethod('pause');
	    }

	    /**
	     * A promise to play the video.
	     *
	     * @promise PlayPromise
	     * @fulfill {void} The video was played.
	     */
	    /**
	     * Play the video if it’s paused. **Note:** on iOS and some other
	     * mobile devices, you cannot programmatically trigger play. Once the
	     * viewer has tapped on the play button in the player, however, you
	     * will be able to use this function.
	     *
	     * @return {PlayPromise}
	     */
	  }, {
	    key: "play",
	    value: function play() {
	      return this.callMethod('play');
	    }

	    /**
	     * Request that the player enters fullscreen.
	     * @return {Promise}
	     */
	  }, {
	    key: "requestFullscreen",
	    value: function requestFullscreen() {
	      if (screenfull.isEnabled) {
	        return screenfull.request(this.element);
	      }
	      return this.callMethod('requestFullscreen');
	    }

	    /**
	     * Request that the player exits fullscreen.
	     * @return {Promise}
	     */
	  }, {
	    key: "exitFullscreen",
	    value: function exitFullscreen() {
	      if (screenfull.isEnabled) {
	        return screenfull.exit();
	      }
	      return this.callMethod('exitFullscreen');
	    }

	    /**
	     * Returns true if the player is currently fullscreen.
	     * @return {Promise}
	     */
	  }, {
	    key: "getFullscreen",
	    value: function getFullscreen() {
	      if (screenfull.isEnabled) {
	        return npo_src.resolve(screenfull.isFullscreen);
	      }
	      return this.get('fullscreen');
	    }

	    /**
	     * Request that the player enters picture-in-picture.
	     * @return {Promise}
	     */
	  }, {
	    key: "requestPictureInPicture",
	    value: function requestPictureInPicture() {
	      return this.callMethod('requestPictureInPicture');
	    }

	    /**
	     * Request that the player exits picture-in-picture.
	     * @return {Promise}
	     */
	  }, {
	    key: "exitPictureInPicture",
	    value: function exitPictureInPicture() {
	      return this.callMethod('exitPictureInPicture');
	    }

	    /**
	     * Returns true if the player is currently picture-in-picture.
	     * @return {Promise}
	     */
	  }, {
	    key: "getPictureInPicture",
	    value: function getPictureInPicture() {
	      return this.get('pictureInPicture');
	    }

	    /**
	     * A promise to prompt the viewer to initiate remote playback.
	     *
	     * @promise RemotePlaybackPromptPromise
	     * @fulfill {void}
	     * @reject {NotFoundError} No remote playback device is available.
	     */
	    /**
	     * Request to prompt the user to initiate remote playback.
	     *
	     * @return {RemotePlaybackPromptPromise}
	     */
	  }, {
	    key: "remotePlaybackPrompt",
	    value: function remotePlaybackPrompt() {
	      return this.callMethod('remotePlaybackPrompt');
	    }

	    /**
	     * A promise to unload the video.
	     *
	     * @promise UnloadPromise
	     * @fulfill {void} The video was unloaded.
	     */
	    /**
	     * Return the player to its initial state.
	     *
	     * @return {UnloadPromise}
	     */
	  }, {
	    key: "unload",
	    value: function unload() {
	      return this.callMethod('unload');
	    }

	    /**
	     * Cleanup the player and remove it from the DOM
	     *
	     * It won't be usable and a new one should be constructed
	     *  in order to do any operations.
	     *
	     * @return {Promise}
	     */
	  }, {
	    key: "destroy",
	    value: function destroy() {
	      var _this5 = this;
	      return new npo_src(function (resolve) {
	        readyMap.delete(_this5);
	        playerMap.delete(_this5.element);
	        if (_this5._originalElement) {
	          playerMap.delete(_this5._originalElement);
	          _this5._originalElement.removeAttribute('data-vimeo-initialized');
	        }
	        if (_this5.element && _this5.element.nodeName === 'IFRAME' && _this5.element.parentNode) {
	          // If we've added an additional wrapper div, remove that from the DOM.
	          // If not, just remove the iframe element.
	          if (_this5.element.parentNode.parentNode && _this5._originalElement && _this5._originalElement !== _this5.element.parentNode) {
	            _this5.element.parentNode.parentNode.removeChild(_this5.element.parentNode);
	          } else {
	            _this5.element.parentNode.removeChild(_this5.element);
	          }
	        }

	        // If the clip is private there is a case where the element stays the
	        // div element. Destroy should reset the div and remove the iframe child.
	        if (_this5.element && _this5.element.nodeName === 'DIV' && _this5.element.parentNode) {
	          _this5.element.removeAttribute('data-vimeo-initialized');
	          var iframe = _this5.element.querySelector('iframe');
	          if (iframe && iframe.parentNode) {
	            // If we've added an additional wrapper div, remove that from the DOM.
	            // If not, just remove the iframe element.
	            if (iframe.parentNode.parentNode && _this5._originalElement && _this5._originalElement !== iframe.parentNode) {
	              iframe.parentNode.parentNode.removeChild(iframe.parentNode);
	            } else {
	              iframe.parentNode.removeChild(iframe);
	            }
	          }
	        }
	        _this5._window.removeEventListener('message', _this5._onMessage);
	        if (screenfull.isEnabled) {
	          screenfull.off('fullscreenchange', _this5.fullscreenchangeHandler);
	        }
	        resolve();
	      });
	    }

	    /**
	     * A promise to get the autopause behavior of the video.
	     *
	     * @promise GetAutopausePromise
	     * @fulfill {boolean} Whether autopause is turned on or off.
	     * @reject {UnsupportedError} Autopause is not supported with the current
	     *         player or browser.
	     */
	    /**
	     * Get the autopause behavior for this player.
	     *
	     * @return {GetAutopausePromise}
	     */
	  }, {
	    key: "getAutopause",
	    value: function getAutopause() {
	      return this.get('autopause');
	    }

	    /**
	     * A promise to set the autopause behavior of the video.
	     *
	     * @promise SetAutopausePromise
	     * @fulfill {boolean} Whether autopause is turned on or off.
	     * @reject {UnsupportedError} Autopause is not supported with the current
	     *         player or browser.
	     */
	    /**
	     * Enable or disable the autopause behavior of this player.
	     *
	     * By default, when another video is played in the same browser, this
	     * player will automatically pause. Unless you have a specific reason
	     * for doing so, we recommend that you leave autopause set to the
	     * default (`true`).
	     *
	     * @param {boolean} autopause
	     * @return {SetAutopausePromise}
	     */
	  }, {
	    key: "setAutopause",
	    value: function setAutopause(autopause) {
	      return this.set('autopause', autopause);
	    }

	    /**
	     * A promise to get the buffered property of the video.
	     *
	     * @promise GetBufferedPromise
	     * @fulfill {Array} Buffered Timeranges converted to an Array.
	     */
	    /**
	     * Get the buffered property of the video.
	     *
	     * @return {GetBufferedPromise}
	     */
	  }, {
	    key: "getBuffered",
	    value: function getBuffered() {
	      return this.get('buffered');
	    }

	    /**
	     * @typedef {Object} CameraProperties
	     * @prop {number} props.yaw - Number between 0 and 360.
	     * @prop {number} props.pitch - Number between -90 and 90.
	     * @prop {number} props.roll - Number between -180 and 180.
	     * @prop {number} props.fov - The field of view in degrees.
	     */
	    /**
	     * A promise to get the camera properties of the player.
	     *
	     * @promise GetCameraPromise
	     * @fulfill {CameraProperties} The camera properties.
	     */
	    /**
	     * For 360° videos get the camera properties for this player.
	     *
	     * @return {GetCameraPromise}
	     */
	  }, {
	    key: "getCameraProps",
	    value: function getCameraProps() {
	      return this.get('cameraProps');
	    }

	    /**
	     * A promise to set the camera properties of the player.
	     *
	     * @promise SetCameraPromise
	     * @fulfill {Object} The camera was successfully set.
	     * @reject {RangeError} The range was out of bounds.
	     */
	    /**
	     * For 360° videos set the camera properties for this player.
	     *
	     * @param {CameraProperties} camera The camera properties
	     * @return {SetCameraPromise}
	     */
	  }, {
	    key: "setCameraProps",
	    value: function setCameraProps(camera) {
	      return this.set('cameraProps', camera);
	    }

	    /**
	     * A representation of a chapter.
	     *
	     * @typedef {Object} VimeoChapter
	     * @property {number} startTime The start time of the chapter.
	     * @property {object} title The title of the chapter.
	     * @property {number} index The place in the order of Chapters. Starts at 1.
	     */
	    /**
	     * A promise to get chapters for the video.
	     *
	     * @promise GetChaptersPromise
	     * @fulfill {VimeoChapter[]} The chapters for the video.
	     */
	    /**
	     * Get an array of all the chapters for the video.
	     *
	     * @return {GetChaptersPromise}
	     */
	  }, {
	    key: "getChapters",
	    value: function getChapters() {
	      return this.get('chapters');
	    }

	    /**
	     * A promise to get the currently active chapter.
	     *
	     * @promise GetCurrentChaptersPromise
	     * @fulfill {VimeoChapter|undefined} The current chapter for the video.
	     */
	    /**
	     * Get the currently active chapter for the video.
	     *
	     * @return {GetCurrentChaptersPromise}
	     */
	  }, {
	    key: "getCurrentChapter",
	    value: function getCurrentChapter() {
	      return this.get('currentChapter');
	    }

	    /**
	     * A promise to get the accent color of the player.
	     *
	     * @promise GetColorPromise
	     * @fulfill {string} The hex color of the player.
	     */
	    /**
	     * Get the accent color for this player. Note this is deprecated in place of `getColorTwo`.
	     *
	     * @return {GetColorPromise}
	     */
	  }, {
	    key: "getColor",
	    value: function getColor() {
	      return this.get('color');
	    }

	    /**
	     * A promise to get all colors for the player in an array.
	     *
	     * @promise GetColorsPromise
	     * @fulfill {string[]} The hex colors of the player.
	     */
	    /**
	     * Get all the colors for this player in an array: [colorOne, colorTwo, colorThree, colorFour]
	     *
	     * @return {GetColorPromise}
	     */
	  }, {
	    key: "getColors",
	    value: function getColors() {
	      return npo_src.all([this.get('colorOne'), this.get('colorTwo'), this.get('colorThree'), this.get('colorFour')]);
	    }

	    /**
	     * A promise to set the accent color of the player.
	     *
	     * @promise SetColorPromise
	     * @fulfill {string} The color was successfully set.
	     * @reject {TypeError} The string was not a valid hex or rgb color.
	     * @reject {ContrastError} The color was set, but the contrast is
	     *         outside of the acceptable range.
	     * @reject {EmbedSettingsError} The owner of the player has chosen to
	     *         use a specific color.
	     */
	    /**
	     * Set the accent color of this player to a hex or rgb string. Setting the
	     * color may fail if the owner of the video has set their embed
	     * preferences to force a specific color.
	     * Note this is deprecated in place of `setColorTwo`.
	     *
	     * @param {string} color The hex or rgb color string to set.
	     * @return {SetColorPromise}
	     */
	  }, {
	    key: "setColor",
	    value: function setColor(color) {
	      return this.set('color', color);
	    }

	    /**
	     * A promise to set all colors for the player.
	     *
	     * @promise SetColorsPromise
	     * @fulfill {string[]} The colors were successfully set.
	     * @reject {TypeError} The string was not a valid hex or rgb color.
	     * @reject {ContrastError} The color was set, but the contrast is
	     *         outside of the acceptable range.
	     * @reject {EmbedSettingsError} The owner of the player has chosen to
	     *         use a specific color.
	     */
	    /**
	     * Set the colors of this player to a hex or rgb string. Setting the
	     * color may fail if the owner of the video has set their embed
	     * preferences to force a specific color.
	     * The colors should be passed in as an array: [colorOne, colorTwo, colorThree, colorFour].
	     * If a color should not be set, the index in the array can be left as null.
	     *
	     * @param {string[]} colors Array of the hex or rgb color strings to set.
	     * @return {SetColorsPromise}
	     */
	  }, {
	    key: "setColors",
	    value: function setColors(colors) {
	      if (!Array.isArray(colors)) {
	        return new npo_src(function (resolve, reject) {
	          return reject(new TypeError('Argument must be an array.'));
	        });
	      }
	      var nullPromise = new npo_src(function (resolve) {
	        return resolve(null);
	      });
	      var colorPromises = [colors[0] ? this.set('colorOne', colors[0]) : nullPromise, colors[1] ? this.set('colorTwo', colors[1]) : nullPromise, colors[2] ? this.set('colorThree', colors[2]) : nullPromise, colors[3] ? this.set('colorFour', colors[3]) : nullPromise];
	      return npo_src.all(colorPromises);
	    }

	    /**
	     * A representation of a cue point.
	     *
	     * @typedef {Object} VimeoCuePoint
	     * @property {number} time The time of the cue point.
	     * @property {object} data The data passed when adding the cue point.
	     * @property {string} id The unique id for use with removeCuePoint.
	     */
	    /**
	     * A promise to get the cue points of a video.
	     *
	     * @promise GetCuePointsPromise
	     * @fulfill {VimeoCuePoint[]} The cue points added to the video.
	     * @reject {UnsupportedError} Cue points are not supported with the current
	     *         player or browser.
	     */
	    /**
	     * Get an array of the cue points added to the video.
	     *
	     * @return {GetCuePointsPromise}
	     */
	  }, {
	    key: "getCuePoints",
	    value: function getCuePoints() {
	      return this.get('cuePoints');
	    }

	    /**
	     * A promise to get the current time of the video.
	     *
	     * @promise GetCurrentTimePromise
	     * @fulfill {number} The current time in seconds.
	     */
	    /**
	     * Get the current playback position in seconds.
	     *
	     * @return {GetCurrentTimePromise}
	     */
	  }, {
	    key: "getCurrentTime",
	    value: function getCurrentTime() {
	      return this.get('currentTime');
	    }

	    /**
	     * A promise to set the current time of the video.
	     *
	     * @promise SetCurrentTimePromise
	     * @fulfill {number} The actual current time that was set.
	     * @reject {RangeError} the time was less than 0 or greater than the
	     *         video’s duration.
	     */
	    /**
	     * Set the current playback position in seconds. If the player was
	     * paused, it will remain paused. Likewise, if the player was playing,
	     * it will resume playing once the video has buffered.
	     *
	     * You can provide an accurate time and the player will attempt to seek
	     * to as close to that time as possible. The exact time will be the
	     * fulfilled value of the promise.
	     *
	     * @param {number} currentTime
	     * @return {SetCurrentTimePromise}
	     */
	  }, {
	    key: "setCurrentTime",
	    value: function setCurrentTime(currentTime) {
	      return this.set('currentTime', currentTime);
	    }

	    /**
	     * A promise to get the duration of the video.
	     *
	     * @promise GetDurationPromise
	     * @fulfill {number} The duration in seconds.
	     */
	    /**
	     * Get the duration of the video in seconds. It will be rounded to the
	     * nearest second before playback begins, and to the nearest thousandth
	     * of a second after playback begins.
	     *
	     * @return {GetDurationPromise}
	     */
	  }, {
	    key: "getDuration",
	    value: function getDuration() {
	      return this.get('duration');
	    }

	    /**
	     * A promise to get the ended state of the video.
	     *
	     * @promise GetEndedPromise
	     * @fulfill {boolean} Whether or not the video has ended.
	     */
	    /**
	     * Get the ended state of the video. The video has ended if
	     * `currentTime === duration`.
	     *
	     * @return {GetEndedPromise}
	     */
	  }, {
	    key: "getEnded",
	    value: function getEnded() {
	      return this.get('ended');
	    }

	    /**
	     * A promise to get the loop state of the player.
	     *
	     * @promise GetLoopPromise
	     * @fulfill {boolean} Whether or not the player is set to loop.
	     */
	    /**
	     * Get the loop state of the player.
	     *
	     * @return {GetLoopPromise}
	     */
	  }, {
	    key: "getLoop",
	    value: function getLoop() {
	      return this.get('loop');
	    }

	    /**
	     * A promise to set the loop state of the player.
	     *
	     * @promise SetLoopPromise
	     * @fulfill {boolean} The loop state that was set.
	     */
	    /**
	     * Set the loop state of the player. When set to `true`, the player
	     * will start over immediately once playback ends.
	     *
	     * @param {boolean} loop
	     * @return {SetLoopPromise}
	     */
	  }, {
	    key: "setLoop",
	    value: function setLoop(loop) {
	      return this.set('loop', loop);
	    }

	    /**
	     * A promise to set the muted state of the player.
	     *
	     * @promise SetMutedPromise
	     * @fulfill {boolean} The muted state that was set.
	     */
	    /**
	     * Set the muted state of the player. When set to `true`, the player
	     * volume will be muted.
	     *
	     * @param {boolean} muted
	     * @return {SetMutedPromise}
	     */
	  }, {
	    key: "setMuted",
	    value: function setMuted(muted) {
	      return this.set('muted', muted);
	    }

	    /**
	     * A promise to get the muted state of the player.
	     *
	     * @promise GetMutedPromise
	     * @fulfill {boolean} Whether or not the player is muted.
	     */
	    /**
	     * Get the muted state of the player.
	     *
	     * @return {GetMutedPromise}
	     */
	  }, {
	    key: "getMuted",
	    value: function getMuted() {
	      return this.get('muted');
	    }

	    /**
	     * A promise to get the paused state of the player.
	     *
	     * @promise GetLoopPromise
	     * @fulfill {boolean} Whether or not the video is paused.
	     */
	    /**
	     * Get the paused state of the player.
	     *
	     * @return {GetLoopPromise}
	     */
	  }, {
	    key: "getPaused",
	    value: function getPaused() {
	      return this.get('paused');
	    }

	    /**
	     * A promise to get the playback rate of the player.
	     *
	     * @promise GetPlaybackRatePromise
	     * @fulfill {number} The playback rate of the player on a scale from 0 to 2.
	     */
	    /**
	     * Get the playback rate of the player on a scale from `0` to `2`.
	     *
	     * @return {GetPlaybackRatePromise}
	     */
	  }, {
	    key: "getPlaybackRate",
	    value: function getPlaybackRate() {
	      return this.get('playbackRate');
	    }

	    /**
	     * A promise to set the playbackrate of the player.
	     *
	     * @promise SetPlaybackRatePromise
	     * @fulfill {number} The playback rate was set.
	     * @reject {RangeError} The playback rate was less than 0 or greater than 2.
	     */
	    /**
	     * Set the playback rate of the player on a scale from `0` to `2`. When set
	     * via the API, the playback rate will not be synchronized to other
	     * players or stored as the viewer's preference.
	     *
	     * @param {number} playbackRate
	     * @return {SetPlaybackRatePromise}
	     */
	  }, {
	    key: "setPlaybackRate",
	    value: function setPlaybackRate(playbackRate) {
	      return this.set('playbackRate', playbackRate);
	    }

	    /**
	     * A promise to get the played property of the video.
	     *
	     * @promise GetPlayedPromise
	     * @fulfill {Array} Played Timeranges converted to an Array.
	     */
	    /**
	     * Get the played property of the video.
	     *
	     * @return {GetPlayedPromise}
	     */
	  }, {
	    key: "getPlayed",
	    value: function getPlayed() {
	      return this.get('played');
	    }

	    /**
	     * A promise to get the qualities available of the current video.
	     *
	     * @promise GetQualitiesPromise
	     * @fulfill {Array} The qualities of the video.
	     */
	    /**
	     * Get the qualities of the current video.
	     *
	     * @return {GetQualitiesPromise}
	     */
	  }, {
	    key: "getQualities",
	    value: function getQualities() {
	      return this.get('qualities');
	    }

	    /**
	     * A promise to get the current set quality of the video.
	     *
	     * @promise GetQualityPromise
	     * @fulfill {string} The current set quality.
	     */
	    /**
	     * Get the current set quality of the video.
	     *
	     * @return {GetQualityPromise}
	     */
	  }, {
	    key: "getQuality",
	    value: function getQuality() {
	      return this.get('quality');
	    }

	    /**
	     * A promise to set the video quality.
	     *
	     * @promise SetQualityPromise
	     * @fulfill {number} The quality was set.
	     * @reject {RangeError} The quality is not available.
	     */
	    /**
	     * Set a video quality.
	     *
	     * @param {string} quality
	     * @return {SetQualityPromise}
	     */
	  }, {
	    key: "setQuality",
	    value: function setQuality(quality) {
	      return this.set('quality', quality);
	    }

	    /**
	     * A promise to get the remote playback availability.
	     *
	     * @promise RemotePlaybackAvailabilityPromise
	     * @fulfill {boolean} Whether remote playback is available.
	     */
	    /**
	     * Get the availability of remote playback.
	     *
	     * @return {RemotePlaybackAvailabilityPromise}
	     */
	  }, {
	    key: "getRemotePlaybackAvailability",
	    value: function getRemotePlaybackAvailability() {
	      return this.get('remotePlaybackAvailability');
	    }

	    /**
	     * A promise to get the current remote playback state.
	     *
	     * @promise RemotePlaybackStatePromise
	     * @fulfill {string} The state of the remote playback: connecting, connected, or disconnected.
	     */
	    /**
	     * Get the current remote playback state.
	     *
	     * @return {RemotePlaybackStatePromise}
	     */
	  }, {
	    key: "getRemotePlaybackState",
	    value: function getRemotePlaybackState() {
	      return this.get('remotePlaybackState');
	    }

	    /**
	     * A promise to get the seekable property of the video.
	     *
	     * @promise GetSeekablePromise
	     * @fulfill {Array} Seekable Timeranges converted to an Array.
	     */
	    /**
	     * Get the seekable property of the video.
	     *
	     * @return {GetSeekablePromise}
	     */
	  }, {
	    key: "getSeekable",
	    value: function getSeekable() {
	      return this.get('seekable');
	    }

	    /**
	     * A promise to get the seeking property of the player.
	     *
	     * @promise GetSeekingPromise
	     * @fulfill {boolean} Whether or not the player is currently seeking.
	     */
	    /**
	     * Get if the player is currently seeking.
	     *
	     * @return {GetSeekingPromise}
	     */
	  }, {
	    key: "getSeeking",
	    value: function getSeeking() {
	      return this.get('seeking');
	    }

	    /**
	     * A promise to get the text tracks of a video.
	     *
	     * @promise GetTextTracksPromise
	     * @fulfill {VimeoTextTrack[]} The text tracks associated with the video.
	     */
	    /**
	     * Get an array of the text tracks that exist for the video.
	     *
	     * @return {GetTextTracksPromise}
	     */
	  }, {
	    key: "getTextTracks",
	    value: function getTextTracks() {
	      return this.get('textTracks');
	    }

	    /**
	     * A promise to get the audio tracks of a video.
	     *
	     * @promise GetAudioTracksPromise
	     * @fulfill {VimeoAudioTrack[]} The audio tracks associated with the video.
	     */
	    /**
	     * Get an array of the audio tracks that exist for the video.
	     *
	     * @return {GetAudioTracksPromise}
	     */
	  }, {
	    key: "getAudioTracks",
	    value: function getAudioTracks() {
	      return this.get('audioTracks');
	    }

	    /**
	     * A promise to get the enabled audio track of a video.
	     *
	     * @promise GetAudioTrackPromise
	     * @fulfill {VimeoAudioTrack} The enabled audio track.
	     */
	    /**
	     * Get the enabled audio track for a video.
	     *
	     * @return {GetAudioTrackPromise}
	     */
	  }, {
	    key: "getEnabledAudioTrack",
	    value: function getEnabledAudioTrack() {
	      return this.get('enabledAudioTrack');
	    }

	    /**
	     * Get the main audio track for a video.
	     *
	     * @return {GetAudioTrackPromise}
	     */
	  }, {
	    key: "getDefaultAudioTrack",
	    value: function getDefaultAudioTrack() {
	      return this.get('defaultAudioTrack');
	    }

	    /**
	     * A promise to get the embed code for the video.
	     *
	     * @promise GetVideoEmbedCodePromise
	     * @fulfill {string} The `<iframe>` embed code for the video.
	     */
	    /**
	     * Get the `<iframe>` embed code for the video.
	     *
	     * @return {GetVideoEmbedCodePromise}
	     */
	  }, {
	    key: "getVideoEmbedCode",
	    value: function getVideoEmbedCode() {
	      return this.get('videoEmbedCode');
	    }

	    /**
	     * A promise to get the id of the video.
	     *
	     * @promise GetVideoIdPromise
	     * @fulfill {number} The id of the video.
	     */
	    /**
	     * Get the id of the video.
	     *
	     * @return {GetVideoIdPromise}
	     */
	  }, {
	    key: "getVideoId",
	    value: function getVideoId() {
	      return this.get('videoId');
	    }

	    /**
	     * A promise to get the title of the video.
	     *
	     * @promise GetVideoTitlePromise
	     * @fulfill {number} The title of the video.
	     */
	    /**
	     * Get the title of the video.
	     *
	     * @return {GetVideoTitlePromise}
	     */
	  }, {
	    key: "getVideoTitle",
	    value: function getVideoTitle() {
	      return this.get('videoTitle');
	    }

	    /**
	     * A promise to get the native width of the video.
	     *
	     * @promise GetVideoWidthPromise
	     * @fulfill {number} The native width of the video.
	     */
	    /**
	     * Get the native width of the currently‐playing video. The width of
	     * the highest‐resolution available will be used before playback begins.
	     *
	     * @return {GetVideoWidthPromise}
	     */
	  }, {
	    key: "getVideoWidth",
	    value: function getVideoWidth() {
	      return this.get('videoWidth');
	    }

	    /**
	     * A promise to get the native height of the video.
	     *
	     * @promise GetVideoHeightPromise
	     * @fulfill {number} The native height of the video.
	     */
	    /**
	     * Get the native height of the currently‐playing video. The height of
	     * the highest‐resolution available will be used before playback begins.
	     *
	     * @return {GetVideoHeightPromise}
	     */
	  }, {
	    key: "getVideoHeight",
	    value: function getVideoHeight() {
	      return this.get('videoHeight');
	    }

	    /**
	     * A promise to get the vimeo.com url for the video.
	     *
	     * @promise GetVideoUrlPromise
	     * @fulfill {number} The vimeo.com url for the video.
	     * @reject {PrivacyError} The url isn’t available because of the video’s privacy setting.
	     */
	    /**
	     * Get the vimeo.com url for the video.
	     *
	     * @return {GetVideoUrlPromise}
	     */
	  }, {
	    key: "getVideoUrl",
	    value: function getVideoUrl() {
	      return this.get('videoUrl');
	    }

	    /**
	     * A promise to get the volume level of the player.
	     *
	     * @promise GetVolumePromise
	     * @fulfill {number} The volume level of the player on a scale from 0 to 1.
	     */
	    /**
	     * Get the current volume level of the player on a scale from `0` to `1`.
	     *
	     * Most mobile devices do not support an independent volume from the
	     * system volume. In those cases, this method will always return `1`.
	     *
	     * @return {GetVolumePromise}
	     */
	  }, {
	    key: "getVolume",
	    value: function getVolume() {
	      return this.get('volume');
	    }

	    /**
	     * A promise to set the volume level of the player.
	     *
	     * @promise SetVolumePromise
	     * @fulfill {number} The volume was set.
	     * @reject {RangeError} The volume was less than 0 or greater than 1.
	     */
	    /**
	     * Set the volume of the player on a scale from `0` to `1`. When set
	     * via the API, the volume level will not be synchronized to other
	     * players or stored as the viewer’s preference.
	     *
	     * Most mobile devices do not support setting the volume. An error will
	     * *not* be triggered in that situation.
	     *
	     * @param {number} volume
	     * @return {SetVolumePromise}
	     */
	  }, {
	    key: "setVolume",
	    value: function setVolume(volume) {
	      return this.set('volume', volume);
	    }

	    /** @typedef {import('timing-object').ITimingObject} TimingObject */
	    /** @typedef {import('./lib/timing-src-connector.types').TimingSrcConnectorOptions} TimingSrcConnectorOptions */
	    /** @typedef {import('./lib/timing-src-connector').TimingSrcConnector} TimingSrcConnector */

	    /**
	     * Connects a TimingObject to the video player (https://webtiming.github.io/timingobject/)
	     *
	     * @param {TimingObject} timingObject
	     * @param {TimingSrcConnectorOptions} options
	     *
	     * @return {Promise<TimingSrcConnector>}
	     */
	  }, {
	    key: "setTimingSrc",
	    value: function () {
	      var _setTimingSrc = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(timingObject, options) {
	        var _this6 = this;
	        var connector;
	        return _regeneratorRuntime().wrap(function _callee$(_context) {
	          while (1) switch (_context.prev = _context.next) {
	            case 0:
	              if (timingObject) {
	                _context.next = 2;
	                break;
	              }
	              throw new TypeError('A Timing Object must be provided.');
	            case 2:
	              _context.next = 4;
	              return this.ready();
	            case 4:
	              connector = new TimingSrcConnector(this, timingObject, options);
	              postMessage(this, 'notifyTimingObjectConnect');
	              connector.addEventListener('disconnect', function () {
	                return postMessage(_this6, 'notifyTimingObjectDisconnect');
	              });
	              return _context.abrupt("return", connector);
	            case 8:
	            case "end":
	              return _context.stop();
	          }
	        }, _callee, this);
	      }));
	      function setTimingSrc(_x, _x2) {
	        return _setTimingSrc.apply(this, arguments);
	      }
	      return setTimingSrc;
	    }()
	  }], [{
	    key: "isVimeoUrl",
	    value: function isVimeoUrl$1(url) {
	      return isVimeoUrl(url);
	    }
	  }]);
	  return Player;
	}(); // Setup embed only if this is not a server runtime
	if (!isServerRuntime) {
	  screenfull = initializeScreenfull();
	  initializeEmbeds();
	  resizeEmbeds();
	  initAppendVideoMetadata();
	  checkUrlTimeParam();
	  updateDRMEmbeds();
	}

	const vimeoManager = () => {
	  //consoleHello('vimeoManager');
	  (function ($) {
	    if ($(".wp-block-embed-vimeo iframe").length) {
	      //const iframe = document.querySelector('iframe');
	      const iframe = $(".wp-block-embed-vimeo iframe");
	      const player = new Player(iframe);
	      player.getVideoTitle().then(function (title) {
	        //console.log('title:', title);
	      }).catch(function (error) {
	        console.log(error);
	      });

	      /*
	      player.getLoop().then(function(loop) {
	          // loop = whether loop is turned on or not
	          //console.log('loop: '+ loop );
	           // if(loop === true) {
	          //     console.log('setting loop to true via js' );
	           //     player.setLoop(true).then(function(sloop) {
	          //         console.log('loop was turned on: ' +sloop);
	          //     }).catch(function(error) {
	          //         console.log(error);
	          //     });
	          // }
	      }).catch(function(error) {
	          console.log(error);
	      });
	      */

	      // player.on('play', function(data) {
	      //     console.log('played the video!');
	      //     console.log(data);
	      // });

	      // player.on('timeupdate', function(data) {
	      //     console.log('timeupdate');
	      //     console.log(data);
	      // });

	      // player.on('ended', function(data) {
	      //     console.log('ended');
	      //     console.log(data);
	      // });
	      // player.on('pause', function(data) {
	      //     console.log('pause');
	      //     console.log(data);
	      // });

	      player.on('error', function (data) {
	        console.log('error');
	        console.log(data);
	      });
	      const playbutton = $(".wp-block-embed-vimeo button.vimeo-control.play");
	      const muted = $(".wp-block-embed-vimeo button.vimeo-control.muted");
	      const unmuted = $(".wp-block-embed-vimeo button.vimeo-control.unmuted");
	      playbutton.on('click', function () {
	        // Note: on iOS and some other mobile devices, you cannot programmatically trigger play
	        player.play().then(function () {
	          // the video was played
	        }).catch(function (error) {
	          console.log(error);
	        });
	      });
	      muted.on('click', function () {
	        $(this).addClass('hide');
	        unmuted.removeClass('hide');
	        player.setMuted(true).then(function (muted) {
	          // muted was turned on
	          //console.log('muted clicked!');
	        }).catch(function (error) {
	          console.log(error);
	        });
	      });
	      unmuted.on('click', function () {
	        $(this).addClass('hide');
	        muted.removeClass('hide');
	        player.setMuted(false).then(function (muted) {
	          // muted was turned off
	          //console.log('unmuted clicked!');
	        }).catch(function (error) {
	          console.log(error);
	        });
	      });
	    }
	  })(jQuery);
	};

	/**
	 * Adds the classname "loaded" to the <body> 
	 * in order to trigger some CSS rules associated to this classname
	 */
	const loadEffects = () => {
	  (function ($) {
	    //consoleHello('Window loaded');
	    $('body').addClass("loaded");
	  })(jQuery);
	};

	(function ($) {
	  $.isMobile = function (type) {
	    var reg = [];
	    var any = {
	      blackberry: 'BlackBerry',
	      android: 'Android',
	      windows: 'IEMobile',
	      opera: 'Opera Mini',
	      ios: 'iPhone|iPad|iPod'
	    };
	    //console.log(navigator.userAgent)
	    type = 'undefined' === typeof type ? '*' : type.toLowerCase();
	    if ('*' == type) reg = $.map(any, function (v) {
	      return v;
	    });else if (type in any) reg.push(any[type]);
	    if (isIOS()) {
	      return true;
	    }
	    return !!(reg.length && navigator.userAgent.match(new RegExp(reg.join('|'), 'i')));
	    function isIOS() {
	      console.log(navigator.platform);
	      console.log(navigator.maxTouchPoints);
	      if (/iPad|iPhone|iPod/.test(navigator.platform)) {
	        return true;
	      } else {
	        return navigator.maxTouchPoints && navigator.maxTouchPoints > 2 && /MacIntel/.test(navigator.platform);
	      }
	    }
	  };
	  $.isSafari = function () {
	    return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
	  };
	  const CDG = {
	    onreadyFunctions: function () {
	      //consoleHello('CDG is ready');
	      cssElements();
	      burgerEffects();
	      menuEffects();
	      scrollEffects();
	      changeContent();
	      splash();
	      modalEffects();
	      scrollWayPoint();
	      vimeoManager();
	      $(window).on('resize', function () {
	        //consoleHello('window has resized');
	      });
	    },
	    onloadFunctions: function () {
	      //consoleHello('CDG is loaded');
	      loadEffects();
	    }
	  };
	  CDG.onreadyFunctions();
	  $(window).on('load', function () {
	    CDG.onloadFunctions();
	  });
	})(jQuery);

	var script$a = {
	        name: 'posts-list',
	        data: function() {
	            return {
	            	loading: 	    false,
	                loading_gif:    config.loadingif,
	            	noresults:      config.noresults,
	            	empty: 		    false,
	                posts: 	        []
	            }
	        },
	        mounted: function () {
	        	//this.filterPosts(); 

	            emitter.on('fireTaxonomy', ($term_id) => {
	                this.filterTaxonomy($term_id);
	            });
	            
	            emitter.on('fireReset', () => {
	                this.resetAll();
	            });     
	        },
	        methods: {
	            filterPosts: function ($term_id) {
	                if($term_id === '') {
	                    $term_id = 'all';
	                }
		            var self = this;
		            var getURL = config.api.index + 'posts/category='+$term_id;

		            self.loading = true;
		            //console.log('loading '+ getURL);
	                (function($){
	                    $('#phpPosts').addClass('loading');

	                    $.get( getURL , function( r ){
	                        self.loading  = false;
	                        self.posts = r;

	                        //console.log(r);
	                        //self.posts.map((post, key) => { 
	                        //});
	                        
	                    }).done(function() {
	                        
	                        setTimeout(() => {
	                            $('#phpPosts').addClass('hide');
	                        }, 250);
	                        setTimeout(() => {
	                            $('#indexGrid').removeClass('loading');
	                        }, 500);
	                        
	                    }).fail(function() {
	                        //console.log('woops');
	                        self.loading = false;
	                        self.posts   = [];
	                        self.empty   = true;
	                    });
	                })( jQuery );
	                

		        },
	            filterTaxonomy: function($term_id){
	                console.log('post filterTaxonomy', $term_id);
	                this.filterPosts($term_id);
	            },
	            resetAll: function(){
	                console.log('Reset Posts');
	                this.empty = false;
	                this.filterPosts();
	            }
	        }
	    };

	const _hoisted_1$8 = {
	  key: 0,
	  class: "row index-row"
	};
	const _hoisted_2$6 = { class: "row" };
	const _hoisted_3$6 = { class: "col-12" };
	const _hoisted_4$2 = { class: "hv-50" };
	const _hoisted_5$2 = { id: "post-404" };
	const _hoisted_6$2 = ["innerHTML"];
	const _hoisted_7$2 = { class: "col" };
	const _hoisted_8$2 = ["id"];
	const _hoisted_9$2 = ["href"];
	const _hoisted_10$2 = { class: "row" };
	const _hoisted_11$2 = { class: "col-xxl-9" };
	const _hoisted_12$2 = ["innerHTML"];
	const _hoisted_13$2 = { class: "col-xxl-3" };
	const _hoisted_14$1 = { class: "card-header" };
	const _hoisted_15$1 = ["innerHTML"];
	const _hoisted_16$1 = ["innerHTML"];
	const _hoisted_17$1 = ["innerHTML"];
	const _hoisted_18$1 = ["id"];
	const _hoisted_19$1 = ["href"];
	const _hoisted_20$1 = ["innerHTML"];
	const _hoisted_21$1 = ["innerHTML"];
	const _hoisted_22 = ["innerHTML"];
	const _hoisted_23 = { class: "card-header" };
	const _hoisted_24 = ["innerHTML"];
	const _hoisted_25 = ["innerHTML"];
	const _hoisted_26 = ["innerHTML"];
	const _hoisted_27 = ["href"];

	function render$a(_ctx, _cache, $props, $setup, $data, $options) {
	  return (Vue.openBlock(), Vue.createElementBlock(Vue.Fragment, null, [
	    (_ctx.empty)
	      ? (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_1$8, [
	          Vue.createElementVNode("div", _hoisted_2$6, [
	            Vue.createElementVNode("div", _hoisted_3$6, [
	              Vue.createCommentVNode(" section "),
	              Vue.createElementVNode("section", _hoisted_4$2, [
	                Vue.createCommentVNode(" article "),
	                Vue.createElementVNode("article", _hoisted_5$2, [
	                  Vue.createElementVNode("h2", {
	                    class: "text-center mt-5",
	                    innerHTML: _ctx.noresults
	                  }, null, 8 /* PROPS */, _hoisted_6$2)
	                ]),
	                Vue.createCommentVNode(" /article ")
	              ]),
	              Vue.createCommentVNode(" /section ")
	            ]),
	            Vue.createCommentVNode(" /.col-12 ")
	          ]),
	          Vue.createCommentVNode(" /.row ")
	        ]))
	      : Vue.createCommentVNode("v-if", true),
	    Vue.createCommentVNode(" /.container "),
	    Vue.createElementVNode("div", {
	      id: "indexGrid",
	      class: Vue.normalizeClass([(_ctx.loading===false)?'loaded':'', "row index-row loading"])
	    }, [
	      (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.posts, (post, key) => {
	        return (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_7$2, [
	          (key<1)
	            ? (Vue.openBlock(), Vue.createElementBlock("div", {
	                key: 0,
	                class: Vue.normalizeClass('card card-post card-main-post ' + post.class),
	                id: 'post-' + post.ID
	              }, [
	                Vue.createElementVNode("a", {
	                  href: post.permalink,
	                  rel: "bookmark"
	                }, [
	                  Vue.createElementVNode("div", _hoisted_10$2, [
	                    Vue.createElementVNode("div", _hoisted_11$2, [
	                      Vue.createElementVNode("figure", {
	                        class: "size-large ratio ratio-3x2 landscape",
	                        innerHTML: post.landscape_img
	                      }, null, 8 /* PROPS */, _hoisted_12$2)
	                    ]),
	                    Vue.createElementVNode("div", _hoisted_13$2, [
	                      Vue.createElementVNode("header", _hoisted_14$1, [
	                        Vue.createElementVNode("div", {
	                          class: "entry-category mb-0",
	                          innerHTML: post.category
	                        }, null, 8 /* PROPS */, _hoisted_15$1),
	                        Vue.createElementVNode("h3", {
	                          class: "card-title mb-0",
	                          innerHTML: post.post_title
	                        }, null, 8 /* PROPS */, _hoisted_16$1),
	                        Vue.createElementVNode("div", {
	                          class: "entry-meta",
	                          innerHTML: post.posted_on
	                        }, null, 8 /* PROPS */, _hoisted_17$1),
	                        _cache[0] || (_cache[0] = Vue.createElementVNode("div", { class: "btn btn-primary entry-readmore" }, null, -1 /* CACHED */))
	                      ]),
	                      Vue.createCommentVNode(" .entry-header ")
	                    ])
	                  ]),
	                  Vue.createCommentVNode(" .row ")
	                ], 8 /* PROPS */, _hoisted_9$2)
	              ], 10 /* CLASS, PROPS */, _hoisted_8$2))
	            : Vue.createCommentVNode("v-if", true),
	          (key>=1)
	            ? (Vue.openBlock(), Vue.createElementBlock("div", {
	                key: 1,
	                class: Vue.normalizeClass('card card-post ' + post.class),
	                id: 'post-' + post.ID
	              }, [
	                Vue.createElementVNode("a", {
	                  href: post.permalink,
	                  rel: "bookmark"
	                }, [
	                  Vue.createElementVNode("div", {
	                    class: "entry-category",
	                    innerHTML: post.category
	                  }, null, 8 /* PROPS */, _hoisted_20$1),
	                  Vue.createElementVNode("figure", {
	                    class: Vue.normalizeClass('size-large ratio portrait ' + post.portrait_ratio),
	                    innerHTML: post.portrait_img
	                  }, null, 10 /* CLASS, PROPS */, _hoisted_21$1),
	                  Vue.createElementVNode("figure", {
	                    class: Vue.normalizeClass('size-large ratio landscape ' + post.landscape_ratio),
	                    innerHTML: post.landscape_img
	                  }, null, 10 /* CLASS, PROPS */, _hoisted_22),
	                  Vue.createElementVNode("header", _hoisted_23, [
	                    Vue.createElementVNode("div", {
	                      class: "entry-meta",
	                      innerHTML: post.posted_on
	                    }, null, 8 /* PROPS */, _hoisted_24),
	                    Vue.createElementVNode("h6", {
	                      class: "card-title mb-0",
	                      innerHTML: post.post_title
	                    }, null, 8 /* PROPS */, _hoisted_25),
	                    Vue.createElementVNode("div", {
	                      class: "entry-excerpt",
	                      innerHTML: post.excerpt
	                    }, null, 8 /* PROPS */, _hoisted_26),
	                    Vue.createElementVNode("div", {
	                      class: "btn btn-primary entry-readmore",
	                      href: post.permalink
	                    }, null, 8 /* PROPS */, _hoisted_27)
	                  ]),
	                  Vue.createCommentVNode(" .entry-header ")
	                ], 8 /* PROPS */, _hoisted_19$1)
	              ], 10 /* CLASS, PROPS */, _hoisted_18$1))
	            : Vue.createCommentVNode("v-if", true),
	          Vue.createCommentVNode(" #post-## ")
	        ]))
	      }), 256 /* UNKEYED_FRAGMENT */))
	    ], 2 /* CLASS */)
	  ], 64 /* STABLE_FRAGMENT */))
	}

	script$a.render = render$a;
	script$a.__file = "src/js/templates/Posts.vue";

	var script$9 = {
	        name: 'categories-list',
	        data: function() {
	            return {
	            	loading: 	    false,
	                loading_gif:    config.loadingif,
	            	noresults:      config.noresults,
	            	empty: 		    false,
	                categories: 	[]
	            }
	        },
	        mounted: function () {
	        	this.filterCategories(); 
	            
	            emitter.on('fireReset', () => {
	                this.inactiveAll();
	            }); 
	        },
	        methods: {
	            filterCategories: function () {
	                //console.log('filterCategories ');
		            var self = this;
		            var getURL = config.api.index + 'post_cats';

		            self.loading = true;
		            
	                (function($){
	                    $.get( getURL , function( r ){
	                        self.loading  = false;
	                        self.categories = r;
	                        //console.log(r);
	                        self.inactiveAll();

	                    }).done(function() {
	                        //
	                    }).fail(function() {
	                        //console.log('woops');
	                        self.loading    = false;
	                        self.categories = [];
	                        self.empty      = true;
	                    });
	                })( jQuery );
	                

		        },
	            filterTaxonomy: function($category){
	                this.inactiveAll();
	                //console.log('category filterTaxonomy ', $category.term_id);
	                emitter.emit('fireTaxonomy', $category.term_id );
	                $category.isActive = true;
	                //console.log('category '+$category.term_id+' active: '+ $category.isActive);
	            },
	            inactiveAll(){
	                //console.log('Switch categories inactive');
	                if(this.categories.constructor === Array) {
	                    this.categories.map((category, key) => { 
	                        category.isActive = false;
	                    });
	                }
	                
	            }
	        }
	    };

	const _hoisted_1$7 = {
	  key: 0,
	  class: "accordion-body"
	};
	const _hoisted_2$5 = { class: "m-0" };
	const _hoisted_3$5 = ["onClick", "innerHTML"];

	function render$9(_ctx, _cache, $props, $setup, $data, $options) {
	  return (_ctx.loading===false)
	    ? (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_1$7, [
	        (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.categories, (category, key) => {
	          return (Vue.openBlock(), Vue.createElementBlock("h3", _hoisted_2$5, [
	            Vue.createElementVNode("a", {
	              onClick: $event => ($options.filterTaxonomy(category)),
	              class: Vue.normalizeClass({ active: category.isActive }),
	              innerHTML: category.name,
	              rel: "bookmark"
	            }, null, 10 /* CLASS, PROPS */, _hoisted_3$5)
	          ]))
	        }), 256 /* UNKEYED_FRAGMENT */))
	      ]))
	    : Vue.createCommentVNode("v-if", true)
	}

	script$9.render = render$9;
	script$9.__file = "src/js/templates/Categories.vue";

	var script$8 = {
	        name: 'projects-list',
	        data: function() {
	            return {
	            	loading: 	    false,
	                loading_gif:    config.loadingif,
	            	noresults:      config.noresults,
	            	empty: 		    false,
	                mode: 	        'grid',
	                sector: 	    null,
	                expertise: 	    null,
	                posts: 	        []
	            }
	        },
	        mounted: function () {
	        	//this.filterPosts(); 

	            emitter.on('fireSector', ($sector_id) => {
	                this.sector = $sector_id;
	                this.filterTaxonomy();
	            }); 

	            emitter.on('fireExpertise', ($expertise_id) => {
	                this.expertise = $expertise_id;
	                this.filterTaxonomy();
	            }); 

	            emitter.on('fireReset', () => {
	                this.resetAll();
	            }); 
	            emitter.on('changeDisplay', ($mode) => {
	                this.mode=$mode;
	                this.resetAll();

	            });
	        },
	        methods: {
	            filterPosts: function () {
	                //console.log(this.mode)

	                let $sector_id = 'all';
	                if(this.sector !== null) {
	                    $sector_id = this.sector;
	                } 

	                let $expertise_id = 'all';
	                if(this.expertise !== null) {
	                    $expertise_id = this.expertise;
	                }

	                var self = this;
		            var getURL = config.api.index + 'projects/sector='+$sector_id+'/expertise='+$expertise_id;
	                //console.log(getURL)

		            self.loading = true;
		            //console.log('loading '+ getURL);
	                (function($){

	                    $('#phpPosts').addClass('loading');

	                    $.get( getURL , function( r ){
	                        self.loading  = false;
	                        self.posts = r;

	                        //console.log(r);
	                        //self.posts.map((post, key) => { 
	                        //});
	                        

	                    }).done(function() {
	                        //setProjectCardPosition();

	                        setTimeout(() => {
	                            $('#phpPosts').addClass('hide');
	                        }, 250);

	                        setTimeout(() => {
	                            $('#indexGrid').removeClass('loading');
	                        }, 500);

	                        self.empty = false;
	                        
	                    }).fail(function() {
	                        //console.log('woops');
	                        self.loading = false;
	                        self.posts   = [];
	                        self.empty   = true;
	                    });
	                })( jQuery );
	                

		        },
	            filterTaxonomy: function(){
	                //console.log('project filterTaxonomy')
	                this.filterPosts();
	            },
	            resetAll: function(){
	                //console.log('Reset Projects');
	                this.empty     = false;
	                this.sector    = null;
	                this.expertise = null;
	                this.filterPosts();
	            }
	        }
	    };

	const _hoisted_1$6 = {
	  key: 0,
	  class: "row index-row"
	};
	const _hoisted_2$4 = { class: "row" };
	const _hoisted_3$4 = { class: "col-12" };
	const _hoisted_4$1 = { class: "hv-50" };
	const _hoisted_5$1 = { id: "post-404" };
	const _hoisted_6$1 = ["innerHTML"];
	const _hoisted_7$1 = { class: "col project-col" };
	const _hoisted_8$1 = ["id"];
	const _hoisted_9$1 = ["href"];
	const _hoisted_10$1 = ["innerHTML"];
	const _hoisted_11$1 = ["innerHTML"];
	const _hoisted_12$1 = { class: "card-header" };
	const _hoisted_13$1 = ["innerHTML"];
	const _hoisted_14 = ["innerHTML"];
	const _hoisted_15 = { class: "table table-striped table-hover" };
	const _hoisted_16 = ["id"];
	const _hoisted_17 = ["href", "innerHTML"];
	const _hoisted_18 = ["innerHTML"];
	const _hoisted_19 = ["innerHTML"];
	const _hoisted_20 = ["innerHTML"];
	const _hoisted_21 = ["innerHTML"];

	function render$8(_ctx, _cache, $props, $setup, $data, $options) {
	  return (Vue.openBlock(), Vue.createElementBlock(Vue.Fragment, null, [
	    (_ctx.empty)
	      ? (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_1$6, [
	          Vue.createElementVNode("div", _hoisted_2$4, [
	            Vue.createElementVNode("div", _hoisted_3$4, [
	              Vue.createCommentVNode(" section "),
	              Vue.createElementVNode("section", _hoisted_4$1, [
	                Vue.createCommentVNode(" article "),
	                Vue.createElementVNode("article", _hoisted_5$1, [
	                  Vue.createElementVNode("h2", {
	                    class: "text-center mt-5",
	                    innerHTML: _ctx.noresults
	                  }, null, 8 /* PROPS */, _hoisted_6$1)
	                ]),
	                Vue.createCommentVNode(" /article ")
	              ]),
	              Vue.createCommentVNode(" /section ")
	            ]),
	            Vue.createCommentVNode(" /.col-12 ")
	          ]),
	          Vue.createCommentVNode(" /.row ")
	        ]))
	      : Vue.createCommentVNode("v-if", true),
	    Vue.createCommentVNode(" /.container "),
	    ((_ctx.mode === 'grid'))
	      ? (Vue.openBlock(), Vue.createElementBlock("div", {
	          key: 1,
	          id: "indexGrid",
	          class: Vue.normalizeClass([(_ctx.loading===false)?'loaded':'', "row project-row loading"])
	        }, [
	          (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.posts, (post, key) => {
	            return (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_7$1, [
	              Vue.createElementVNode("div", {
	                class: Vue.normalizeClass('card card-post card-project ' + post.class),
	                id: 'post-' + post.ID
	              }, [
	                Vue.createElementVNode("a", {
	                  href: post.permalink,
	                  rel: "bookmark"
	                }, [
	                  Vue.createElementVNode("figure", {
	                    class: Vue.normalizeClass('size-large ratio portrait ' + post.portrait_ratio),
	                    innerHTML: post.portrait_img
	                  }, null, 10 /* CLASS, PROPS */, _hoisted_10$1),
	                  Vue.createElementVNode("figure", {
	                    class: Vue.normalizeClass('size-large ratio landscape ' + post.landscape_ratio),
	                    innerHTML: post.landscape_img
	                  }, null, 10 /* CLASS, PROPS */, _hoisted_11$1),
	                  Vue.createElementVNode("header", _hoisted_12$1, [
	                    Vue.createElementVNode("h6", {
	                      class: "card-title mb-0",
	                      innerHTML: post.post_title
	                    }, null, 8 /* PROPS */, _hoisted_13$1),
	                    Vue.createElementVNode("div", {
	                      class: "entry-location",
	                      innerHTML: post.location
	                    }, null, 8 /* PROPS */, _hoisted_14),
	                    _cache[0] || (_cache[0] = Vue.createElementVNode("div", { class: "btn btn-primary entry-readmore" }, null, -1 /* CACHED */))
	                  ]),
	                  Vue.createCommentVNode(" .entry-header ")
	                ], 8 /* PROPS */, _hoisted_9$1)
	              ], 10 /* CLASS, PROPS */, _hoisted_8$1),
	              Vue.createCommentVNode(" #post-## ")
	            ]))
	          }), 256 /* UNKEYED_FRAGMENT */))
	        ], 2 /* CLASS */))
	      : Vue.createCommentVNode("v-if", true),
	    ((_ctx.mode === 'list'))
	      ? (Vue.openBlock(), Vue.createElementBlock("div", {
	          key: 2,
	          id: "indexList",
	          class: Vue.normalizeClass([(_ctx.loading===false)?'loaded':'', "row project-row loading"])
	        }, [
	          Vue.createElementVNode("table", _hoisted_15, [
	            _cache[1] || (_cache[1] = Vue.createElementVNode("thead", null, [
	              Vue.createElementVNode("tr", null, [
	                Vue.createElementVNode("th", { scope: "col" }, "Project"),
	                Vue.createElementVNode("th", { scope: "col" }, "Sector"),
	                Vue.createElementVNode("th", { scope: "col" }, "Expertise"),
	                Vue.createElementVNode("th", { scope: "col" }, "Location"),
	                Vue.createElementVNode("th", { scope: "col" }, "Year")
	              ])
	            ], -1 /* CACHED */)),
	            Vue.createElementVNode("tbody", null, [
	              (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.posts, (post, key) => {
	                return (Vue.openBlock(), Vue.createElementBlock("tr", null, [
	                  Vue.createElementVNode("th", {
	                    scope: "row",
	                    class: Vue.normalizeClass(post.class),
	                    id: 'post-' + post.ID
	                  }, [
	                    Vue.createElementVNode("a", {
	                      rel: "bookmark",
	                      href: post.permalink,
	                      innerHTML: post.post_title,
	                      class: "stretched-link"
	                    }, null, 8 /* PROPS */, _hoisted_17)
	                  ], 10 /* CLASS, PROPS */, _hoisted_16),
	                  Vue.createElementVNode("td", {
	                    innerHTML: post.sector
	                  }, null, 8 /* PROPS */, _hoisted_18),
	                  Vue.createElementVNode("td", {
	                    innerHTML: post.expertise
	                  }, null, 8 /* PROPS */, _hoisted_19),
	                  Vue.createElementVNode("td", {
	                    innerHTML: post.location
	                  }, null, 8 /* PROPS */, _hoisted_20),
	                  Vue.createElementVNode("td", {
	                    innerHTML: post.year
	                  }, null, 8 /* PROPS */, _hoisted_21)
	                ]))
	              }), 256 /* UNKEYED_FRAGMENT */)),
	              Vue.createCommentVNode(" #post-## ")
	            ])
	          ])
	        ], 2 /* CLASS */))
	      : Vue.createCommentVNode("v-if", true)
	  ], 64 /* STABLE_FRAGMENT */))
	}

	script$8.render = render$8;
	script$8.__file = "src/js/templates/Projects.vue";

	var script$7 = {
	        name: 'sector-list',
	        data: function() {
	            return {
	            	loading: 	    false,
	                loading_gif:    config.loadingif,
	            	noresults:      config.noresults,
	            	empty: 		    false,
	                terms: 	        []
	            }
	        },
	        mounted: function () {
	        	this.filterTerms();   
	            
	            emitter.on('fireReset', () => {
	                this.inactiveAll();
	            }); 
	        },
	        methods: {
	            filterTerms: function () {
		            var self = this;
		            var getURL = config.api.index + 'taxonomy=sector';

		            self.loading = true;
		            //console.log('loading '+ getURL);
	                (function($){
	                    $.get( getURL , function( r ){
	                        self.loading  = false;
	                        self.terms = r;

	                        self.terms.map((term, key) => { 
	                            term.isActive = false;
	                        });

	                    }).done(function() {
	                        //
	                    }).fail(function() {
	                        //console.log('woops');
	                        self.loading    = false;
	                        self.terms = [];
	                        self.empty      = true;
	                    });
	                })( jQuery );
	                

		        },
	            filterTaxonomy: function($term){
	                //console.log('sector filterTaxonomy ', $term.term_id);
	                this.inactiveAll();   
	                $term.isActive = true;
	                emitter.emit('fireSector', $term.term_id );
	            },
	            inactiveAll(){
	                //console.log('Inactive Sectors');
	                this.terms.map((term, key) => { 
	                    term.isActive = false;
	                });
	            }
	        }
	    };

	const _hoisted_1$5 = {
	  key: 0,
	  class: "accordion-body"
	};
	const _hoisted_2$3 = { class: "m-0" };
	const _hoisted_3$3 = ["onClick", "innerHTML"];

	function render$7(_ctx, _cache, $props, $setup, $data, $options) {
	  return (_ctx.loading===false)
	    ? (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_1$5, [
	        (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.terms, (term, key) => {
	          return (Vue.openBlock(), Vue.createElementBlock("h3", _hoisted_2$3, [
	            Vue.createElementVNode("a", {
	              onClick: $event => ($options.filterTaxonomy(term)),
	              class: Vue.normalizeClass({ active: term.isActive }),
	              innerHTML: term.name,
	              rel: "bookmark"
	            }, null, 10 /* CLASS, PROPS */, _hoisted_3$3)
	          ]))
	        }), 256 /* UNKEYED_FRAGMENT */))
	      ]))
	    : Vue.createCommentVNode("v-if", true)
	}

	script$7.render = render$7;
	script$7.__file = "src/js/templates/Sectors.vue";

	var script$6 = {
	        name: 'expertise-list',
	        data: function() {
	            return {
	            	loading: 	    false,
	                loading_gif:    config.loadingif,
	            	noresults:      config.noresults,
	            	empty: 		    false,
	                terms: 	        []
	            }
	        },
	        mounted: function () {
	        	this.filterTerms();  

	            emitter.on('fireReset', () => {
	                this.inactiveAll();
	            });        
	        },
	        methods: {
	            filterTerms: function () {
		            var self = this;
		            var getURL = config.api.index + 'taxonomy=expertise';

		            self.loading = true;
		            //console.log('loading '+ getURL);
	                (function($){
	                    $.get( getURL , function( r ){
	                        self.loading  = false;
	                        self.terms = r;

	                        self.terms.map((term, key) => { 
	                            term.isActive = false;
	                        });

	                    }).done(function() {
	                        //
	                    }).fail(function() {
	                        //console.log('woops');
	                        self.loading    = false;
	                        self.terms = [];
	                        self.empty      = true;
	                    });
	                })( jQuery );
	                

		        },
	            filterTaxonomy: function($term){
	                //console.log('expertises filterTaxonomy ', $term.term_id);
	                this.inactiveAll();   
	                $term.isActive = true;
	                emitter.emit('fireExpertise', $term.term_id );
	            },
	            inactiveAll(){
	                //console.log('Inactive Expertises');
	                this.terms.map((term, key) => { 
	                    term.isActive = false;
	                });
	            }
	        }
	    };

	const _hoisted_1$4 = {
	  key: 0,
	  class: "accordion-body"
	};
	const _hoisted_2$2 = { class: "m-0" };
	const _hoisted_3$2 = ["onClick", "innerHTML"];

	function render$6(_ctx, _cache, $props, $setup, $data, $options) {
	  return (_ctx.loading===false)
	    ? (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_1$4, [
	        (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.terms, (term, key) => {
	          return (Vue.openBlock(), Vue.createElementBlock("h3", _hoisted_2$2, [
	            Vue.createElementVNode("a", {
	              onClick: $event => ($options.filterTaxonomy(term)),
	              class: Vue.normalizeClass({ active: term.isActive }),
	              innerHTML: term.name,
	              rel: "bookmark"
	            }, null, 10 /* CLASS, PROPS */, _hoisted_3$2)
	          ]))
	        }), 256 /* UNKEYED_FRAGMENT */))
	      ]))
	    : Vue.createCommentVNode("v-if", true)
	}

	script$6.render = render$6;
	script$6.__file = "src/js/templates/Expertises.vue";

	var script$5 = {
	        name: 'people-cards',
	        data: function() {
	            return {
	            	loading: 	    false,
	                loading_gif:    config.loadingif,
	            	noresults:      config.noresults,
	            	empty: 		    false,
	                role: 	        null,
	                posts: 	        []
	            }
	        },
	        mounted: function () {
	        	this.filterPosts(); 

	            emitter.on('fireRole', ($role_id) => {
	                this.role = $role_id;
	                this.filterTaxonomy();
	            });  
	            
	            emitter.on('fireReset', () => {
	                this.resetAll();
	            }); 
	        },
	        methods: {
	            filterPosts: function () {
	                let $role_id = 'all';
	                if(this.role !== null) {
	                    $role_id = this.role;
	                }

		            var self = this;
		            var getURL = config.api.index + 'people/role='+$role_id;

		            self.loading = true;
		            //console.log('loading '+ getURL);
	                (function($){
	                    $.get( getURL , function( r ){
	                        self.loading  = false;
	                        self.posts = r;

	                        //console.log(r);
	                        //self.posts.map((post, key) => { 
	                        //});

	                    }).done(function() {
	                        setTimeout(() => {
	                            $('#peopleGrid').removeClass('loading');
	                        }, 500);
	                        
	                    }).fail(function() {
	                        //console.log('woops');
	                        self.loading = false;
	                        self.posts   = [];
	                        self.empty   = true;
	                    });
	                })( jQuery );
	                

		        },
	            filterTaxonomy: function(){
	                console.log('people filterTaxonomy', this.role);
	                this.filterPosts();
	            },
	            resetAll: function(){
	                console.log('Reset People');
	                this.empty = false;
	                this.role  = null,
	                this.filterPosts();
	            },
	            selectMember: function($member_id){
	                console.log('select member ' +$member_id);
	                emitter.emit('fireMemberSelected', $member_id);
	            }
	        }
	    };

	const _hoisted_1$3 = {
	  key: 0,
	  class: "row index-row"
	};
	const _hoisted_2$1 = { class: "row" };
	const _hoisted_3$1 = { class: "col-12" };
	const _hoisted_4 = { class: "hv-50" };
	const _hoisted_5 = { id: "post-404" };
	const _hoisted_6 = ["innerHTML"];
	const _hoisted_7 = { class: "col people-col" };
	const _hoisted_8 = ["id"];
	const _hoisted_9 = ["onClick"];
	const _hoisted_10 = ["innerHTML"];
	const _hoisted_11 = { class: "card-header" };
	const _hoisted_12 = ["innerHTML"];
	const _hoisted_13 = ["innerHTML"];

	function render$5(_ctx, _cache, $props, $setup, $data, $options) {
	  return (Vue.openBlock(), Vue.createElementBlock(Vue.Fragment, null, [
	    (_ctx.empty)
	      ? (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_1$3, [
	          Vue.createElementVNode("div", _hoisted_2$1, [
	            Vue.createElementVNode("div", _hoisted_3$1, [
	              Vue.createCommentVNode(" section "),
	              Vue.createElementVNode("section", _hoisted_4, [
	                Vue.createCommentVNode(" article "),
	                Vue.createElementVNode("article", _hoisted_5, [
	                  Vue.createElementVNode("h2", {
	                    class: "text-center mt-5",
	                    innerHTML: _ctx.noresults
	                  }, null, 8 /* PROPS */, _hoisted_6)
	                ]),
	                Vue.createCommentVNode(" /article ")
	              ]),
	              Vue.createCommentVNode(" /section ")
	            ]),
	            Vue.createCommentVNode(" /.col-12 ")
	          ]),
	          Vue.createCommentVNode(" /.row ")
	        ]))
	      : Vue.createCommentVNode("v-if", true),
	    Vue.createCommentVNode(" /.container "),
	    Vue.createElementVNode("div", {
	      id: "peopleGrid",
	      class: Vue.normalizeClass([(_ctx.loading===false)?'loaded':'', "row people-row loading"])
	    }, [
	      (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.posts, (post, key) => {
	        return (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_7, [
	          Vue.createElementVNode("div", {
	            class: Vue.normalizeClass('card card-post card-people ' + post.class),
	            id: 'post-' + post.ID
	          }, [
	            Vue.createElementVNode("a", {
	              rel: "bookmark",
	              "data-bs-toggle": "modal",
	              "data-bs-target": "#modalMember",
	              onClick: $event => ($options.selectMember(post.ID))
	            }, [
	              Vue.createElementVNode("figure", {
	                class: Vue.normalizeClass('size-large ratio portrait ratio-2x3'),
	                innerHTML: post.thumbnail
	              }, null, 8 /* PROPS */, _hoisted_10),
	              Vue.createElementVNode("header", _hoisted_11, [
	                Vue.createElementVNode("h6", {
	                  class: "card-title mb-0",
	                  innerHTML: post.post_title
	                }, null, 8 /* PROPS */, _hoisted_12),
	                Vue.createElementVNode("div", {
	                  class: "entry-member-role",
	                  innerHTML: post.role
	                }, null, 8 /* PROPS */, _hoisted_13)
	              ]),
	              Vue.createCommentVNode(" .entry-header ")
	            ], 8 /* PROPS */, _hoisted_9)
	          ], 10 /* CLASS, PROPS */, _hoisted_8),
	          Vue.createCommentVNode(" #post-## ")
	        ]))
	      }), 256 /* UNKEYED_FRAGMENT */))
	    ], 2 /* CLASS */)
	  ], 64 /* STABLE_FRAGMENT */))
	}

	script$5.render = render$5;
	script$5.__file = "src/js/templates/People.vue";

	var script$4 = {
	        name: 'peoplemodal-list',
	        data: function() {
	            return {
	            	loading: 	    false,
	                role: 	        null,
	                selected: 	    null,
	                members:        null,
	                posts: 	        []
	            }
	        },
	        mounted: function () {

	            let element  = this.$el;
	            if(element.parentElement.dataset.members != ''){
	                this.members = JSON.parse(element.parentElement.dataset.members);
	            }

	        	this.filterPosts(); 

	            emitter.on('fireRole', ($role_id) => {
	                this.role = $role_id;
	                this.filterTaxonomy();
	            });
	            
	            emitter.on('fireReset', () => {
	                this.resetAll();
	            }); 

	            emitter.on('fireMemberSelected', ($member_id) => {
	                //console.log('Member in modal ' +$member_id);
	                this.selected = $member_id;
	            }); 
	        },
	        methods: {
	            filterPosts: function () {

	                //console.log('members');
	                //console.log(this.members);
	                if(this.members !== null) {
	                    //[{"id":689,"title":"Harry Samplename"},{"id":687,"title":"Jill Samplename"}]
	                    let memberString = this.members.map(ele => ele.id).join(",");
	                    var getURL = config.api.index + 'people/members='+memberString;
	                } else {

	                    let $role_id = 'all';
	                    if(this.role !== null) {
	                        $role_id = this.role;
	                    }

	                    
	                    var getURL = config.api.index + 'people/role='+$role_id;
	                }

	                var self = this;

	                self.loading = true;
	                //console.log('loading '+ getURL);
	                (function($){
	                    $.get( getURL , function( r ){
	                        self.loading  = false;
	                        self.posts = r;

	                        //console.log(r);
	                        //self.posts.map((post, key) => { 
	                        //});

	                    }).done(function() {

	                        
	                    }).fail(function() {
	                        //console.log('woops');
	                        self.loading = false;
	                        self.posts   = [];
	                    });
	                })( jQuery );
	                    
	                
		        },
	            filterTaxonomy: function(){
	                //console.log('people modal filterTaxonomy', this.role)
	                this.filterPosts();
	            },
	            resetAll: function(){
	                //console.log('Reset PeopleModal');
	                this.role  = null,
	                this.filterPosts();
	            }
	        }
	    };

	const _hoisted_1$2 = ["data-key", "innerHTML"];

	function render$4(_ctx, _cache, $props, $setup, $data, $options) {
	  return (Vue.openBlock(), Vue.createElementBlock(Vue.Fragment, null, [
	    Vue.createCommentVNode(" Member "),
	    (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.posts, (post, key) => {
	      return (Vue.openBlock(), Vue.createElementBlock("div", {
	        "data-key": key,
	        class: Vue.normalizeClass((post.ID===_ctx.selected)? post.slideclass + ' active' : post.slideclass ),
	        innerHTML: post.membercontent
	      }, null, 10 /* CLASS, PROPS */, _hoisted_1$2))
	    }), 256 /* UNKEYED_FRAGMENT */)),
	    Vue.createCommentVNode(" /.Member ")
	  ], 2112 /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */))
	}

	script$4.render = render$4;
	script$4.__file = "src/js/templates/PeopleModal.vue";

	var script$3 = {
	        name: 'roles-list',
	        data: function() {
	            return {
	            	loading: 	    false,
	                loading_gif:    config.loadingif,
	            	noresults:      config.noresults,
	            	empty: 		    false,
	                terms: 	        []
	            }
	        },
	        mounted: function () {
	        	this.filterTerms(); 
	            
	            emitter.on('fireReset', () => {
	                this.inactiveAll();
	            }); 
	        },
	        methods: {
	            filterTerms: function () {
		            var self = this;
		            var getURL = config.api.index + 'taxonomy=role';

		            self.loading = true;
		            //console.log('loading '+ getURL);
	                (function($){
	                    $.get( getURL , function( r ){
	                        self.loading  = false;
	                        self.terms = r;

	                        self.terms.map((term, key) => { 
	                            term.isActive = false;
	                        });

	                    }).done(function() {
	                        //
	                    }).fail(function() {
	                        //console.log('woops');
	                        self.loading    = false;
	                        self.terms = [];
	                        self.empty      = true;
	                    });
	                })( jQuery );
	                

		        },
	            filterTaxonomy: function($term){
	                console.log('roles filterTaxonomy ', $term.term_id);
	                this.inactiveAll();   
	                $term.isActive = true;
	                emitter.emit('fireRole', $term.term_id );
	            },
	            inactiveAll(){
	                console.log('Inactive Roles');
	                this.terms.map((term, key) => { 
	                    term.isActive = false;
	                });
	            }
	        }
	    };

	const _hoisted_1$1 = {
	  key: 0,
	  class: "accordion-body"
	};
	const _hoisted_2 = { class: "m-md-0" };
	const _hoisted_3 = ["onClick", "innerHTML"];

	function render$3(_ctx, _cache, $props, $setup, $data, $options) {
	  return (_ctx.loading===false)
	    ? (Vue.openBlock(), Vue.createElementBlock("div", _hoisted_1$1, [
	        (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.terms, (term, key) => {
	          return (Vue.openBlock(), Vue.createElementBlock("h3", _hoisted_2, [
	            Vue.createElementVNode("a", {
	              onClick: $event => ($options.filterTaxonomy(term)),
	              class: Vue.normalizeClass({ active: term.isActive }),
	              innerHTML: term.name,
	              rel: "bookmark"
	            }, null, 10 /* CLASS, PROPS */, _hoisted_3)
	          ]))
	        }), 256 /* UNKEYED_FRAGMENT */))
	      ]))
	    : Vue.createCommentVNode("v-if", true)
	}

	script$3.render = render$3;
	script$3.__file = "src/js/templates/Roles.vue";

	var script$2 = {
	        name: 'people-list',
	        data: function() {
	            return {
	                members: []
	            }
	        },
	        mounted: function () {
	            let element  = this.$el;
	            this.members = JSON.parse(element.parentElement.dataset.members);
	        },
	        methods: {
	            selectMember: function($member_id){
	                //console.log('select member ' +$member_id)
	                emitter.emit('fireMemberSelected', $member_id);
	            }
	        }
	    };

	const _hoisted_1 = ["onClick", "innerHTML"];

	function render$2(_ctx, _cache, $props, $setup, $data, $options) {
	  return (Vue.openBlock(true), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(_ctx.members, (member, key) => {
	    return (Vue.openBlock(), Vue.createElementBlock("strong", null, [
	      Vue.createElementVNode("a", {
	        rel: "bookmark",
	        href: "#",
	        "data-bs-toggle": "modal",
	        "data-bs-target": "#modalMember",
	        onClick: $event => ($options.selectMember(member.id)),
	        innerHTML: member.title
	      }, null, 8 /* PROPS */, _hoisted_1),
	      _cache[0] || (_cache[0] = Vue.createElementVNode("br", null, null, -1 /* CACHED */))
	    ]))
	  }), 256 /* UNKEYED_FRAGMENT */))
	}

	script$2.render = render$2;
	script$2.__file = "src/js/templates/PeopleList.vue";

	var script$1 = {
	        name: 'reset-item',
	        data: function() {
	            return {
	            	loading: 	    false,
	                title: 	        'Reset'
	            }
	        },
	        mounted: function () {
	        	//this.filterTerms();            
	        },
	        methods: {
	            launchReset: function(){
	                console.log('reseting');
	                emitter.emit('fireReset', true );
	            }
	        }
	    };

	function render$1(_ctx, _cache, $props, $setup, $data, $options) {
	  return (Vue.openBlock(), Vue.createElementBlock("a", {
	    onClick: _cache[0] || (_cache[0] = $event => ($options.launchReset()))
	  }, Vue.toDisplayString(_ctx.title), 1 /* TEXT */))
	}

	script$1.render = render$1;
	script$1.__file = "src/js/templates/Reset.vue";

	var script = {
	        name: 'button-display',
	        data: function() {
	            return {
	            	loading: 	    false,
	                mode: 	        'grid'
	            }
	        },
	        mounted: function () {
	        	//this.filterTerms();            
	        },
	        methods: {
	            changeDisplay: function(){
	                if(this.mode === 'list') {
	                    this.mode = 'grid';
	                } else {
	                    this.mode = 'list';
	                }
	                console.log('changing display');
	                emitter.emit('changeDisplay', this.mode );
	            }
	        }
	    };

	function render(_ctx, _cache, $props, $setup, $data, $options) {
	  return (Vue.openBlock(), Vue.createElementBlock("button", {
	    onClick: _cache[0] || (_cache[0] = $event => ($options.changeDisplay())),
	    class: Vue.normalizeClass([_ctx.mode, "btn-display"])
	  }, null, 2 /* CLASS */))
	}

	script.render = render;
	script.__file = "src/js/templates/Display.vue";

	var tinyEmitter = {exports: {}};

	function E () {
	  // Keep this empty so it's easier to inherit from
	  // (via https://github.com/lipsmack from https://github.com/scottcorgan/tiny-emitter/issues/3)
	}

	E.prototype = {
	  on: function (name, callback, ctx) {
	    var e = this.e || (this.e = {});

	    (e[name] || (e[name] = [])).push({
	      fn: callback,
	      ctx: ctx
	    });

	    return this;
	  },

	  once: function (name, callback, ctx) {
	    var self = this;
	    function listener () {
	      self.off(name, listener);
	      callback.apply(ctx, arguments);
	    }
	    listener._ = callback;
	    return this.on(name, listener, ctx);
	  },

	  emit: function (name) {
	    var data = [].slice.call(arguments, 1);
	    var evtArr = ((this.e || (this.e = {}))[name] || []).slice();
	    var i = 0;
	    var len = evtArr.length;

	    for (i; i < len; i++) {
	      evtArr[i].fn.apply(evtArr[i].ctx, data);
	    }

	    return this;
	  },

	  off: function (name, callback) {
	    var e = this.e || (this.e = {});
	    var evts = e[name];
	    var liveEvents = [];

	    if (evts && callback) {
	      for (var i = 0, len = evts.length; i < len; i++) {
	        if (evts[i].fn !== callback && evts[i].fn._ !== callback)
	          liveEvents.push(evts[i]);
	      }
	    }

	    // Remove event from queue to prevent memory leak
	    // Suggested by https://github.com/lazd
	    // Ref: https://github.com/scottcorgan/tiny-emitter/commit/c6ebfaa9bc973b33d110a84a307742b7cf94c953#commitcomment-5024910

	    (liveEvents.length)
	      ? e[name] = liveEvents
	      : delete e[name];

	    return this;
	  }
	};

	tinyEmitter.exports = E;
	tinyEmitter.exports.TinyEmitter = E;

	var Emitter = tinyEmitter.exports;

	//console.log('VUE Main loaded')

	var emitter = new Emitter();
	const config = {
	  api: {
	    index: REST_POSTS_URL
	  },
	  nonce: REST_NONCE,
	  loadingif: REST_LOADING_GIF,
	  noresults: REST_NO_RESULTS
	};

	/* //example
	if(document.getElementById("journalList")){
	    const app = Vue.createApp(App).mount('#journalList')
	}
	*/
	if (document.getElementById("appPosts")) {
	  Vue__default["default"].createApp(script$a).mount('#appPosts');
	}
	if (document.getElementById("appCategories")) {
	  Vue__default["default"].createApp(script$9).mount('#appCategories');
	}
	if (document.getElementById("appProjects")) {
	  Vue__default["default"].createApp(script$8).mount('#appProjects');
	}
	if (document.getElementById("appSectors")) {
	  Vue__default["default"].createApp(script$7).mount('#appSectors');
	}
	if (document.getElementById("appExpertises")) {
	  Vue__default["default"].createApp(script$6).mount('#appExpertises');
	}
	if (document.getElementById("appPeople")) {
	  Vue__default["default"].createApp(script$5).mount('#appPeople');
	}
	if (document.getElementById("appPeopleModal")) {
	  Vue__default["default"].createApp(script$4).mount('#appPeopleModal');
	}
	if (document.getElementById("appRoles")) {
	  Vue__default["default"].createApp(script$3).mount('#appRoles');
	}
	if (document.getElementById("appReset")) {
	  Vue__default["default"].createApp(script$1).mount('#appReset');
	}
	if (document.getElementById("appDisplay")) {
	  Vue__default["default"].createApp(script).mount('#appDisplay');
	}
	document.addEventListener('DOMContentLoaded', function (event) {
	  //console.log('DOMContentLoaded')
	  if (document.getElementById("appPeopleList")) {
	    Vue__default["default"].createApp(script$2).mount('#appPeopleList');
	  }
	});

	exports.Alert = alert;
	exports.Button = button;
	exports.Carousel = carousel_1;
	exports.Collapse = collapse;
	exports.Dropdown = dropdown;
	exports.Modal = modal;
	exports.Offcanvas = offcanvas;
	exports.Popover = popover;
	exports.Scrollspy = scrollspy;
	exports.Tab = tab;
	exports.Toast = toast;
	exports.Tooltip = tooltip;
	exports.config = config;
	exports.emitter = emitter;

	Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=child-theme.js.map
