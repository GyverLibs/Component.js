This is an automatic translation and may be incorrect in some places. See the source README and examples for authoritative information.

# Component.js
Reactive micro framework for creating and updating HTML elements as JS objects

- Vanilla JS, direct work from the browser without compilation, support for eval-plugins
- 2.5 kB gzip vs. 6 kB Preact (minimum identical example), compile to pico version of 1.5 kB
- Virtual DOM is 1.5 times faster than Preact
- Installation and removal of properties, attributes, datasets, classes, styles, animations, event handlers
- Updating parameters
- Support for Shadow Dom
- Normalization of text and numerical fields
- Support for Reactive State
- Life cycle: callbacks for mounting, rendering, updating and removing an element
- Autodisable handlers and binds when removing an element
- Support for SVG elements + set of ready-made tools
- Creating Component Templates
- Projects based on:[UI.js](https://github.com/GyverLibs/UI.js), [SVPlot.js](https://github.com/GyverLibs/SVPlot.js), [Settings](https://github.com/GyverLibs/Settings), [Bitmaper2](https://github.com/AlexGyver/Bitmaper2), [ota-projects](https://github.com/AlexGyver/ota-projects)

[demo](https://gyverlibs.github.io/Component.js/test/)

> NPM: `npm i @alexgyver/component`
>
> Browser: https://gyverlibs.github.io/Component.js/Component.min.js
>
> Browser (tiny): https://gyverlibs.github.io/Component.js/Component.tiny.min.js
>
> Browser (pico): https://gyverlibs.github.io/Component.js/Component.pico.min.js

## EL
### Config.
Parameters for config`cfg`with which`make`/`update`:

| Parameter | Accepts | Description |
|-------------------------------------------------------------------------------------------------------------------------------------------
|`parent`     | `Node`| Mount the created element in the specified |
|`insertBefore`| `Number`| Mount in`parent`before the index. It also works for`child`                                                                           |
| `tag`        | `Строка`| HTML tag for child objects |
|`svg`        | `Boolean`| SVG flag for child objects |
|`children`   | `Конфиг\|Массив [Конфиг\|HTML\|Node\|Null\|Массив\|State]`| Create children and add to the element. No instructions.`tag`add`div`. Null ignored |
|`children_r`Like you.`children`| Replace children |
|`props`      | `Объект {name: Any\|Функция\|State}`| Add properties as`el[name] = val`                                                                                                      |
| `attrs`      | `Объект {name: Any\|Функция\|State}`| Add attributes as`setAttribute(name, val)`. `null`- remove the attribute |
|`data`       | `Объект {name: Any\|Функция\|State}`| Add datasets as`data-name = val`. `null`- delete the dataset |
|`style`| | Add styles to style |
| |`Строка\|Функция\|State`| CSS styles of view`color: red; padding: 0`                                                                                                     |
|              | `Объект {styleName: Строка\|Функция\|State}`| At`styleName`==`_raw`It adds styles in line form. Supports`'--property'`                                                         |
| `style_r`Like you.`style`| Replace all styles |
|`class`| | Add classes to classList |
| |`Строка\|Функция\|State`| Line of view`newClass active foo bar`                                                                                                       |
|              | `Объект {className: Bool\|Функция\|State}`| true value adds class, false removes. Prix`className`==`_raw`Adds classes as a line |
| |`Массив [Строка\|Null]`| Array of class strings, null ignored, for example`['foo', false && 'bar']`                                                                 |
| `class_r`Like you.`class`| Replace all classes |
|`transition` | `Объект {styleName: Any, ... }`| Add CSS transition`duration: 300, easing: 'ease', delay: 0, onEnd: func`, time in MS, you can specify the handler of a single end |
|`events`     | `Объект {eventName: func}`| Connect events where`eventName`Like click, change. |
| |`Функция`| Processor function |
| |`Объект {handler: Функция, opts...}`You can add options for addEventListener, for example.`once: true, passive: false`                                                            |
| `events_r`Like you.`events`| Replace all event handlers |
|`on<>`       | `Функция\|Объект`If the parameter starts with`on`Add event handler (intercept standard onclick/onpress + lowercase). View of the object as`events`|
| `onMount`    | `Функция`| Called when joining DOM |
|`onRender`   | `Функция`| Called when drawing (moment of appearance of dimensions) |
|`onUpdate`   | `Функция`| Called when updating (via`update`or`State`)                                                                                       |
| `onResize`   | `Функция`Called when you change the size |
|`onDestroy`  | `Функция`| Called when removed through`EL.remove(el)`, `EL.clear(el)`or`el.remove()`                                                              |
| `register`   | `Функция`| Must return the unsubscribe function or an array of unsubscribe functions, they will be called when you delete the item |
|`context`    | `Объект`| Tie the context, he's making his way into the child. When the context is updated, all calls will occur with it, not with the old |.
|`$`          | `Строка`| Add the created element to the context with the name`$значение`                                                                                   |
| `push`       | `Массив`| Add the created element to the specified array |
|`Другие`     | `Строка\|Функция\|State`| To be added as`props`                                                                                                                 |

> [!TIP]
> Short parameter names:`text` == `textContent`, `html` == `innerHTML`, `ctx` == `context`, `child` == `children`

> [!NOTE]
>- When updating.`update`Everything that is specified as **add** will be added, and **replace** will replace the old one.
>- `State`-binds on the same parameter (+ sub-parameter) and name replace the old
>Event handlers replace the old ones with the same events. With a parameter.`once: true`- not replaced
>In the event handlers of elements (click, input...) and onEnd animations are added itself`Event`, i.e. properties`e.target`others
>- All handlers are receiving an object.`{el, ctx}`where el is the element itself, ctx is its context. Also in all processors throws context in`this`(if handler - function())
>Lifecycle handlers (onMount, onRender...) are connected only when you create an element, you can not update them in update

### Functions
Static methods`EL`:

```js
// Create an element
EL.make(tag, cfg = {}, svg = false)

// Update the element
EL.update(el, cfg);

// Connect to the parent, null - disconnect. beforeIndex is the child index of the parent, before which insert
EL.mount(el, parent, beforeIndex = null);

// Replace the child old with a new el, old remove, have el start editing with call handlers. Return el.
EL.replace(old, el, keepContext = true);

// Remove all children
EL.clear(el, recursive = true);

// Remove the element
EL.remove(el, recursive = true);

// Add an unsubscribe function or an array of functions that will be called when the item is removed
EL.register(el, unsub);

// move on a DOM tree (1, -1)
EL.move(el, dir);
```

> [!NOTE]
> Methods`update`, `mount`, `clear`, `remove`add to the created element and transmit it with the first argument, that is, you can call`el.update(cfg)`, `el.mount(parent)`etc.

### Versions
#### tiny
- Methods are not created per element
- No lifecycle and handlers onMount, onUpdate...
- Removal and cleaning of an element is not recursive
- No disabling event handlers in remove
- No functions replace, makeShadow, setTemplate, useTemplate
- No support for State and functions in parameter values

#### pico
- How`tiny`
- No SVG.
- No addCSS functions, removeCSS

### State
```js
constructor(init = {});

// state
addStates(obj);

// condition
hasState(name);

// plug in
bind(name, map = (e) => e.value);

// Subscribe, function of the form fn(name, val)
subscribe(name, fn);
```

Reactive behavior needs to be created`State`with parameters like:

```js
let state = new State({foo: 1});
let state2 = useState({foo: 1});    // React-style
```

> [!WARNING]
> You cannot create parameters with names.`subscribe`, `addStates`, `hasState`and`bind`! They won't work.

The object can be changed and read the created fields as

```js
state.foo = 123;
console.log(state.foo);
```

The method is used to connect the state to the element`bind(имя)`or`bind(имя, map)`For example:

```js
let state = useState({ count: 0 });

EL.make('button', {
    parent: document.body,
    text: state.bind('count'),
    onclick: () => {
        state.count += 1;   // will change the text
    },
});
```
> [!NOTE]
> Connect`State`And the array with them can only be in the parameters where it is supported.

Customized conclusion:

```js
EL.make('button', {
    parent: document.body,
    text: state.bind('count', e => 'Count: ' + e.value),
    onclick: () => {
        state.count += 1;   // will change the text
    },
});
```

You can also transfer an array of states. The initial value will be taken from **the first**, the reaction will be on everything:

```js
let state = useState({ count: 0, name: 'test' });

EL.make('button', {
    parent: document.body,
    class: 'btn',
    text: [
        state.bind('count', e => 'Count: ' + e.value),
        state.bind('name', e => 'Name: ' + e.value),
    ]
});

state.count = 10;       // Change the text to 'Count: 10 -
state.name = 'hello';   // Change the lyrics to 'Name: hello'
```

States are supported wherever indicated in the list of parameters above, that is, classes and styles are also:

```js
let state = useState({ foo: false, bar: true, display: 'block' });

EL.make('button', {
    parent: document.body,
    // class: state.bind('foo'),
    class: {
        // For a convenient setting of default values in the object, you can prescribe them in the  raw parameter
        _raw: 'my-button my-class',
        foo: state.bind('foo'), // bool
        bar: state.bind('bar'), // bool
    },
    style: {
        display: state.bind('display'), // string
    }
});
```

The state supports any type of data, that is, you can bind to`child_r`Reactively replace children with configured objects:

```js
let state = useState({ children: [] });

EL.make('div', {
    parent: document.body,
    class: 'card',
    child_r: state.bind('children'),
});

state.children = [
    {
        tag: 'span',
        text: 'hello',
    },
    {
        tag: 'span',
        text: 'world',
    }
];
```

The repeated state (by the same parameter) will be replaced, i.e. the last one will remain when updated:

```js
let btn = EL.make('button', {
    parent: document.body,
    text: state.bind('name'),
});

EL.update(btn, {
    text: state.bind('name'),
});
```

You can subscribe to the state by yourself as:

```js
state.subscribe('foo', (key, val) => console.log(key, val));
```

## SVG
Toolkit for creating SVG components:

```js
SVG.make(tag, cfg);
SVG.update(el, cfg);

// return the config.
SVG.svg(attrs, cfg);
SVG.rect(x, y, w, h, rx, ry, attrs, cfg);
SVG.circle(x, y, r, attrs, cfg);
SVG.line(x1, y1, x2, y2, attrs, cfg);
SVG.polyline(points, attrs, cfg);
SVG.polygon(points, attrs, cfg);
SVG.path(d, attrs, cfg);
SVG.text(text, x, y, attrs, cfg);

// Create and return the element
SVG.make_svg(attrs, cfg);
SVG.make_rect(x, y, w, h, rx, ry, attrs, cfg);
SVG.make_circle(x, y, r, attrs, cfg);
SVG.make_line(x1, y1, x2, y2, attrs, cfg);
SVG.make_polyline(points, attrs, cfg);
SVG.make_polygon(points, attrs, cfg);
SVG.make_path(d, attrs, cfg);
SVG.make_text(text, x, y, attrs, cfg);
```

## Others.
```js
// Adding styles is unique. Without ID, the hash will be calculated.
function addCSS(css, id = null);

// Remove styles. Without ID, the hash will be calculated.
function removeCSS(css, id = null);

// Create a shadow element from the specified tag / Node host, children will connect to it in shadowRoot, styles will be recorded in $style
function makeShadow(host, cfg = {}, css = '');

// Determine the global template, fn is the function that returns the cfg configuration
function setTemplate(name, tag, fn);

// Call for a template
function useTemplate(name, ...args);
```

## Examples
### Minimum example
```js
let div1 = EL.make('div', {     // create a div
    parent: document.body,      // attach
    text: 'hello 1',            // text
    class: 'card bordered',     // line
    style: 'color: red',        // lineage
});

// Styles and classes can be defined by the object

let div2 = EL.make('div', {     // create a div
    text: 'hello 2',            // text
    class: {                    // class object + conditionally
        card: true,
        bordered: false,
    },
    style: {                    // object
        color: 'green',
        'font-size': '20px',
    }
});

// can be attached manually
div2.mount(document.body);
```

### Updates
```js
// (div1 and div2 from the previous example)
// After 1 second, change the text, style and remove the class bordered

setTimeout(() => {
    div1.update({
        text: 'hello world!',
        class: {
            bordered: false,
        },
        style: {
            color: 'unset',
        }
    });
}, 1000);

// You can clean/rewrite styles and classes through  r.

setTimeout(() => {
    div2.update({
        class_r: '',
        style_r: '',
    });
}, 2000);
```

### Embedded elements
```js
EL.make('div', {
    parent: document.body,
    class: 'card',
    child: [             // may be massive
        {
            tag: 'span',
            text: 'hello 1',
        },
        {
            // tagless will be div
            class: 'card',
            child: {     // It can be an object (1 element)
                tag: 'span',
                text: 'hello 2',
            }
        }
    ]
});

// trickery

EL.make('div', {
    parent: document.body,
    class: 'card',
    child: [
        {},                     // valid, empty div
        null,                   // Well, there's nothing to add.
        undefined,              // Well, there's nothing to add.
        true && {               // You can add children under the condition
            tag: 'span',
            text: 'hello 1',
        }
    ]
});
```

### Events and handlers
```js
EL.make('button', {
    parent: document.body,
    text: 'press me',
    class: 'btn',

    // Click handler. You can write onclick and onclick.
    onClick: (e) => {
        console.log('click!', e, e.el, e.ctx);
        // e - Event
        // e.el - the element itself (button)
        // e.ctx - context (described below)
    },

    // You can add options for events, the handler is specified in handler
    onmousedown: {
        handler: () => console.log('press'),
        once: true
    },

    // You can plug it in like this.
    events: {
        mousemove: () => { },

        input: {
            handler: () => { },
            passive: false
        }
    }
});
```

### The Life Cycle and Its Processors
```js
// the button changes the counter, after 5 clicks the button is removed

let count = 0;

EL.make('button', {
    parent: document.body,
    class: 'btn',
    text: 'press',
    onclick: e => {
        e.el.update({ text: 'update ' + count });
        if (++count == 5) e.el.remove();
    },
    onMount: () => {
        console.log('div mount');     // Called after adding to the body
    },
    onRender: () => {
        console.log('div render');    // will be called after the actual rendering
    },
    onUpdate: () => {
        console.log('div update');    // call after updating the parameters
    },
    onDestroy: () => {
        console.log('div destroy');   // call up after removal
    },
});
```

### States and reactivity
```js
// state
let state = new State({ count: 0, name: 'Alex' });

// Example 1 (without state)
EL.make('button', {
    parent: document.body,
    class: 'btn',
    text: 0,
    onclick: (e) => e.el.update({ text: Number(e.el.textContent) + 1 }),
});

// example
EL.make('button', {
    parent: document.body,
    class: 'btn',
    text: state.bind('count'),  // count
    onclick: () => {
        state.count += 1;       // will change the text
    },
});

// example
EL.make('button', {
    parent: document.body,
    class: 'btn',
    text: state.bind('count', e => 'Count: ' + e.value),    // customization
    onclick: () => {
        state.count += 1;       // will change the text
    },
});

// example
EL.make('div', {
    parent: document.body,
    class: 'card',
    child: [
        {
            tag: 'input',
            type: 'text',
            size: 10,
            value: state.name,      // default
            oninput: e => state.name = e.el.value,  // changeable
        },
        {
            tag: 'span',
            text: state.bind('name'),   // It changes here.
        }
    ]
});
```

### Context and export
```js
let obj = {};   // context
let arr = [];   // stratum

EL.make('div', {            // create a div
    push: arr,              // add div to the array (the arr variable above)
    ctx: obj,               // context for $ and handlers (variable obj above)
    $: 'myDiv',             // Create $myDiv in context
    parent: document.body,  // attach
    child: [             // add
        {
            tag: 'span',        // span
            $: 'mySpan',        // Context throws into children, create $mySpan
            text: 'text',       // texted
        },
        {
            tag: 'button',
            class: 'btn',
            text: 'say hello',
            onclick: (e) => {
                // e.ctx - context
                // Update the text and color mySpan
                e.ctx.$mySpan.update({
                    text: 'hello!',
                    style: 'color: red',
                });
            }
        },
        {
            tag: 'button',
            class: 'btn',
            text: 'remove',
            onclick: (e) => {
                e.ctx.$myDiv.remove();    // remove all div containers
            },
        },
    ],
});

console.log(obj);   // {$myDiv: div.card, $mySpan: span, $counter: span}
console.log(arr);   // [div.card]

// We'll add a counter field. Parent context is used
obj.$myDiv.update({
    child: {
        tag: 'span',
        $: 'counter',   // Create a $counter in obj
        text: 0,
    }
});

// We'll change the timer counter.
let count = 0;
setInterval(() => {
    obj.$counter.update({
        text: count++,
    });
}, 1000);

// After 3 seconds, replace mySpan with a new button and save it in context.
setTimeout(() => {
    obj.$mySpan = EL.replace(obj.$mySpan, EL.make('button', {
        class: 'btn',
        text: obj.$mySpan.textContent,
    }));
}, 3000);
```

### Animations.
```js
EL.make('div', {
    // Animate and delete after completion
    parent: document.body,
    style: { width: '50px', height: '50px', backgroundColor: 'orange' },
    transition: {
        width: '150px', 
        height: '150px',
        duration: 1500,
        onEnd: (e) => e.el.remove()
    },
});
```

### Patterns of components
```js
// through the global EL template
setTemplate('userCard', 'div', (name, lastname, birthdate) => ({
    class: 'card',
    child: [
        { tag: 'h3', text: `${name} ${lastname}` },
        { tag: 'p', text: `Birthdate: ${birthdate}` }
    ]
}));

useTemplate('userCard', 'Alice', 'Smith', '1995-06-12').mount(document.body);
useTemplate('userCard', 'Bob', 'Johnson', '1990-01-01').mount(document.body);

// manually + parent
const myTemplate = (name, lastname, birthdate, parent) => (EL.make('div', {
    class: 'card',
    parent,
    child: [
        { tag: 'h3', text: `${name} ${lastname}` },
        { tag: 'p', text: `Birthdate: ${birthdate}` }
    ]
}));

myTemplate('Alice', 'Smith', '1995-06-12', document.body);
myTemplate('Bob', 'Johnson', '1990-01-01', document.body);

// configuration factory

const myButton = (text, color) => ({
    tag: 'button',
    text: text,
    style: {
        _raw: 'padding: 5px 10px; color: white; border: none; border-radius: 4px; margin: 0 5px;',
        backgroundColor: color,
    }
});

EL.make('div', {
    class: 'card',
    parent: document.body,
    child: [
        myButton('hello', 'red'),
        myButton('world', 'blue'),
        myButton('kek', 'green'),
    ]
});
```

### Shadow DOM
```js
// element with its own isolated styles

makeShadow('div', {
    parent: document.body,
    child: [
        {
            class: 'myclass',
            child: {
                text: 'I am shadow!',
            }
        }
    ]
},
    '.myclass{color:red;}'
);
```

### SVG
```js
let circ = SVG.make_circle(100, 100, 30, { fill: 'red' });

SVG.make_svg({ width: 200, height: 200 }, {
    parent: document.body,
    style: 'border: 1px solid #ccc',
    child: [
        // manually
        {
            tag: 'rect',
            attrs: {
                x: 10,
                y: 130,
                width: 50,
                height: 50,
                fill: 'green',
            }
        },

        // external
        circ,

        // builder
        SVG.rect(10, 10, 50, 50, 5, 5, { fill: 'blue' }),
        SVG.line(0, 0, 200, 200, { stroke: 'black', 'stroke-width': 2 })
    ],
});

EL.make('hr', { parent: document.body });

// circle
setInterval(() => {
    circ.update({ attrs: { cx: Math.random() * 200, cy: Math.random() * 200 } })
}, 300);
```
