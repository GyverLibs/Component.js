export class State {
    constructor(init = {}) {
        this._data = {};
        this._subs = new Map();
        this._missing = new Set();
        this.addStates(init);
    }

    // добавить состояния
    addStates(obj) {
        for (const name in obj) {
            if (name in this || name in this._data) continue;

            this._data[name] = obj[name];

            Object.defineProperty(this, name, {
                get: () => this._data[name],
                set: (value) => {
                    const missing = this._missing.delete(name);
                    if (!missing && Object.is(this._data[name], value)) return;
                    this._data[name] = value;
                    const subs = this._subs.get(name);
                    if (subs) subs.forEach(fn => fn(name, value));
                    this._subs.get(null)?.forEach(fn => fn(name, value));
                }
            });
        }
    }

    // имеет состояние
    hasState(name) {
        return name in this._data;
    }

    // подключить состояние
    bind(name, map = (e) => e.value) {
        if (!this.hasState(name)) {
            this._missing.add(name);
            this.addStates({ [name]: undefined });
        }
        return { _state: this, name, map };
    }

    // подписаться, функция вида fn(name, val). name = null - подписаться на все
    subscribe(name, fn) {
        if (!this._subs.has(name)) this._subs.set(name, new Set());
        const subs = this._subs.get(name);
        subs.add(fn);
        return () => subs.delete(fn);
    }

    // получить снимок всех или выбранных значений
    getValues(names = Object.keys(this._data)) {
        return Object.fromEntries(names.map(name => [name, this._data[name]]));
    }
}

export function useState(init) {
    return new State(init);
}