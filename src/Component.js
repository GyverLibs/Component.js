import { EL } from "./EL.js";
export { EL };

/// #if typeof NO_SVG === 'undefined' || !NO_SVG
import { SVG } from "./SVG.js";
export { SVG };
/// #endif

/// #if typeof NO_STYLE === 'undefined' || !NO_STYLE
import { addCSS, removeCSS } from "./Style.js";
export { addCSS, removeCSS };
/// #endif

/// #if typeof NO_STATE === 'undefined' || !NO_STATE
import { State, useState } from "./State.js";
export { State, useState };
/// #endif

/// #if typeof NO_SHADOW === 'undefined' || !NO_SHADOW

// Создать теневой элемент от указанного тега/Node host, дети подключатся к нему в shadowRoot, стили запишутся в $style
export function makeShadow(host, cfg = {}, css = '') {
    if (!host) return null;

    if (!(host instanceof Node)) host = document.createElement(host);
    host.attachShadow({ mode: 'open' });

    EL.update(host.shadowRoot, {
        ctx: cfg.context ?? cfg.ctx,
        child: [{ tag: 'style', $: 'style', text: css }, cfg.child, cfg.children],
    });
    delete cfg.child;
    delete cfg.children;
    return EL.update(host, cfg);
}

/// #endif

/// #if typeof NO_TEMPLATE === 'undefined' || !NO_TEMPLATE

// Определить глобальный шаблон, fn - функция, возвращающая cfg-конфиг
export function setTemplate(name, tag, fn) {
    _templates.set(name, (...args) => EL.make(tag, fn(...args)));
}

// Вызвать шаблон
export function useTemplate(name, ...args) {
    const t = _templates.get(name);
    return t ? t(...args) : null;
}

const _templates = new Map();

/// #endif
