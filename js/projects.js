// Interactive demos for the pages in projects/. The main page does not load this.
(function () {
    'use strict';

    const { hdb, hawker } = window.SITE_DATA;
    const $ = id => document.getElementById(id);
    const dollars = n => '$' + Math.round(n).toLocaleString('en-SG');
    const cents = n => '$' + n.toFixed(2);

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function predict(town, sqm, age, rank) {
        return hdb.intercept + hdb.perSqm * sqm + hdb.perYear * age +
            hdb.perFloorRank * rank + hdb.towns[town];
    }

    const floorsFor = rank => `${rank * 3 - 2} to ${rank * 3}`;

    /* HDB price predictor */

    if ($('estimator')) (function estimator() {
        const town = $('flat-town'), size = $('flat-size'), age = $('flat-age'), floor = $('flat-floor');
        const facade = $('facade');
        const RANKS = 17;

        Object.keys(hdb.towns).forEach(name => town.append(new Option(name, name)));
        town.value = 'Queenstown';

        const storeys = [];
        for (let rank = RANKS; rank >= 1; rank--) {
            const row = el('span', 'storey');
            row.dataset.rank = rank;
            storeys.push(row);
            facade.append(row);
        }
        facade.addEventListener('click', e => {
            const row = e.target.closest('.storey');
            if (!row) return;
            floor.value = row.dataset.rank;
            update();
        });

        const labels = ['Starting point', 'Size', 'Age', 'Town', 'Floor', 'Estimate'];
        const rows = labels.map(label => {
            const li = el('li');
            const track = el('span', 'track');
            const bar = el('span', 'bar');
            const amount = el('span', 'amount');
            track.append(bar);
            li.append(el('span', 'part', label), track, amount);
            $('build-up').append(li);
            return { li, bar, amount };
        });

        function update() {
            const sqm = +size.value, years = +age.value, rank = +floor.value;
            const price = predict(town.value, sqm, years, rank);
            const usable = price >= 150000;

            $('out-size').textContent = `${sqm} sqm`;
            $('out-age').textContent = years === 1 ? '1 year' : `${years} years`;
            $('out-floor').textContent = floorsFor(rank);
            size.setAttribute('aria-valuetext', `${sqm} square metres`);
            age.setAttribute('aria-valuetext', `${years} years`);
            floor.setAttribute('aria-valuetext', `Floors ${floorsFor(rank)}`);

            const estimate = $('estimate');
            estimate.replaceChildren();
            estimate.classList.toggle('is-out', !usable);
            if (usable) {
                estimate.append(el('strong', '', dollars(price)), ' estimated resale price');
            } else {
                estimate.append(el('strong', '', 'Out of range.'), ' A straight-line model undershoots on small, old flats in cheaper towns, so I would not trust its number here.');
            }
            $('gable-price').textContent = !usable ? '?' :
                price >= 1e6 ? `${(price / 1e6).toFixed(2)}M` : `${Math.round(price / 1000)}K`;
            $('gable-town').textContent = town.value;
            storeys.forEach(s => s.classList.toggle('is-on', +s.dataset.rank === rank));

            const parts = [hdb.intercept, hdb.perSqm * sqm, hdb.perYear * years, hdb.towns[town.value], hdb.perFloorRank * rank];
            const spans = [];
            let sum = 0;
            parts.forEach(p => { spans.push([sum, sum + p]); sum += p; });
            spans.push([0, sum]);
            const ends = spans.flat();
            const low = Math.min(0, ...ends), range = Math.max(...ends) - low;
            rows.forEach((row, i) => {
                const [a, b] = spans[i];
                row.bar.style.left = `${(Math.min(a, b) - low) / range * 100}%`;
                row.bar.style.width = `${Math.abs(b - a) / range * 100}%`;
                row.li.classList.toggle('is-minus', b < a);
                const n = Math.abs(Math.round(b - a)).toLocaleString('en-SG');
                const sign = b - a < 0 ? '\u2212' : (i > 0 && i < 5 && b !== a ? '+' : '');
                row.amount.textContent = `${sign}$${n}`;
            });
        }

        $('flat-form').addEventListener('input', update);
        $('flat-form').addEventListener('submit', e => e.preventDefault());
        $('estimator').hidden = false;
        update();
    })();

    /* Hawker prices */

    if ($('hawker')) (function hawkerPrices() {
        const { items, firstYear } = hawker;
        const count = items[0].paid.length;
        const slider = $('menu-year'), menu = $('menu'), chart = $('chart');
        const years = Array.from({ length: count }, (_, i) => firstYear + i);
        let chosen = 0;

        const prices = items.map((item, i) => {
            const label = el('label', 'dish');
            const radio = el('input');
            radio.type = 'radio';
            radio.name = 'dish';
            radio.value = i;
            radio.checked = i === 0;
            const price = el('span', 'dish-price');
            label.append(radio, el('span', 'dish-name', item.name), el('span', 'dish-dots'), price);
            menu.append(label);
            return price;
        });

        const NS = 'http://www.w3.org/2000/svg';
        function shape(tag, attrs, text) {
            const node = document.createElementNS(NS, tag);
            for (const key in attrs) node.setAttribute(key, attrs[key]);
            if (text !== undefined) node.textContent = text;
            return node;
        }

        let toX;
        function drawChart() {
            const W = Math.max(280, chart.clientWidth), H = W < 480 ? 300 : 380;
            const pad = { top: 16, right: W < 480 ? 74 : 104, bottom: 32, left: 46 };
            const item = items[chosen], at = slider.value - firstYear;
            const all = item.paid.concat(item.real);
            const lo = Math.min(...all), hi = Math.max(...all);
            const step = [0.05, 0.1, 0.2, 0.25, 0.5, 1].find(s => (hi - lo) / s <= 5) || 1;
            const y0 = Math.floor(lo / step) * step, y1 = Math.ceil(hi / step) * step;
            toX = i => pad.left + i / (count - 1) * (W - pad.left - pad.right);
            const toY = v => H - pad.bottom - (v - y0) / (y1 - y0) * (H - pad.top - pad.bottom);
            const line = values => values.map((v, i) => `${i ? 'L' : 'M'}${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`).join('');

            const svg = shape('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img',
                'aria-label': `${item.name}, ${firstYear} to ${years[count - 1]}. Price paid went from ${cents(item.paid[0])} to ${cents(item.paid[count - 1])}. In 2019 dollars it went from ${cents(item.real[0])} to ${cents(item.real[count - 1])}.` });

            for (let v = y0; v <= y1 + step / 2; v += step) {
                svg.append(
                    shape('line', { class: 'grid', x1: pad.left, x2: W - pad.right, y1: toY(v), y2: toY(v) }),
                    shape('text', { class: 'tick', x: pad.left - 8, y: toY(v) + 4, 'text-anchor': 'end' }, cents(v)));
            }
            years.forEach((year, i) => {
                if (i % (W < 480 ? 5 : 2) === 0) svg.append(shape('text', { class: 'tick', x: toX(i), y: H - 8, 'text-anchor': 'middle' }, year));
            });

            svg.append(
                shape('line', { class: 'cursor', x1: toX(at), x2: toX(at), y1: pad.top, y2: H - pad.bottom }),
                shape('path', { class: 'line line-real', d: line(item.real) }),
                shape('path', { class: 'line line-paid', d: line(item.paid) }),
                shape('circle', { class: 'dot dot-real', cx: toX(at), cy: toY(item.real[at]), r: 5 }),
                shape('circle', { class: 'dot dot-paid', cx: toX(at), cy: toY(item.paid[at]), r: 6 }));

            const last = count - 1, endX = toX(last) + 12;
            svg.append(
                shape('text', { class: 'name', x: endX, y: toY(item.paid[last]) + 5 }, W < 480 ? 'Paid' : 'Price paid'),
                shape('text', { class: 'name', x: endX, y: toY(item.real[last]) + 5 }, W < 480 ? '2019 $' : '2019 dollars'));
            chart.replaceChildren(svg);
        }

        function drawTable() {
            const table = el('table'), head = el('tr'), body = el('tbody'), thead = el('thead');
            ['Year', 'Price paid', '2019 dollars'].forEach(t => { const th = el('th', '', t); th.scope = 'col'; head.append(th); });
            years.forEach((year, i) => {
                const tr = el('tr'), th = el('th', '', year);
                th.scope = 'row';
                tr.append(th, el('td', '', cents(items[chosen].paid[i])), el('td', '', cents(items[chosen].real[i])));
                body.append(tr);
            });
            thead.append(head);
            table.append(thead, body);
            $('chart-table').replaceChildren(table);
        }

        function update() {
            const at = slider.value - firstYear, item = items[chosen];
            $('out-year').textContent = slider.value;
            prices.forEach((node, i) => { node.textContent = cents(items[i].paid[at]); });

            const change = Math.round((item.paid[at] / item.paid[0] - 1) * 100);
            const summary = $('menu-summary');
            summary.replaceChildren(el('strong', '', `${item.name} in ${slider.value}: ${cents(item.paid[at])} a ${item.unit}`));
            summary.append(at === 0 ? `Adjusted by its own CPI category, that is ${cents(item.real[0])} in 2019 dollars.` :
                `Up ${change}% since ${firstYear}. Adjusted by its own CPI category, that is ${cents(item.real[at])} in 2019 dollars.`);
            drawChart();
        }

        slider.addEventListener('input', update);
        menu.addEventListener('change', e => { chosen = +e.target.value; drawTable(); update(); });
        const fromPointer = e => {
            const x = e.clientX - chart.getBoundingClientRect().left;
            const i = Math.round((x - toX(0)) / (toX(count - 1) - toX(0)) * (count - 1));
            const year = firstYear + Math.max(0, Math.min(count - 1, i));
            if (year !== +slider.value) { slider.value = year; update(); }
        };
        chart.addEventListener('pointermove', fromPointer);
        chart.addEventListener('pointerdown', fromPointer);

        $('hawker').hidden = false;
        drawTable();
        update();
        let width = chart.clientWidth;
        window.addEventListener('resize', () => {
            if (chart.clientWidth !== width) { width = chart.clientWidth; drawChart(); }
        });
    })();
})();
