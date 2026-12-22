export class State {
    constructor(init = {}) {
        this._data = {};
        this._subs = new Map();
        this._missing = new Set();
        this.addStates(init);
    }

    // добавить состояниe
    addState(name, value) {
        if (name in this || name in this._data) return;

        this._data[name] = value;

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

    // добавить состояния
    addStates(obj) {
        for (const name in obj) this.addState(name, obj[name]);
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
        return { _state: this, name, map, get: () => this[name], set: (value) => this[name] = value };
    }

    // подписаться, функция вида fn(name/array, val). name = null - подписаться на все
    subscribe(name, fn) {
        if (Array.isArray(name)) {
            const unsubs = name.map(n => this.subscribe(n, fn));
            return () => unsubs.forEach(unsub => unsub());
        }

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