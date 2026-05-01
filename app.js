// SVGWave — Wave Background Generator
function generate() {
    const layers = +document.getElementById('layers').value;
    const height = +document.getElementById('height').value;
    const amp = +document.getElementById('amp').value;
    const smooth = +document.getElementById('smooth').value;
    const c1 = document.getElementById('c1').value;
    const c2 = document.getElementById('c2').value;

    document.getElementById('layers-val').textContent = layers;
    document.getElementById('height-val').textContent = height;
    document.getElementById('amp-val').textContent = amp;
    document.getElementById('smooth-val').textContent = smooth;

    const svg = document.getElementById('wave-svg');
    svg.innerHTML = '';

    for (let l = 0; l < layers; l++) {
        const opacity = 0.3 + (l / layers) * 0.7;
        const yOffset = height + (l * 20);
        const color = interpolateColor(c1, c2, l / Math.max(1, layers - 1));
        const points = [];
        const segments = smooth + 2;
        
        for (let i = 0; i <= segments; i++) {
            const x = (i / segments) * 1440;
            const y = 320 - yOffset + Math.sin((i + l * 2) * Math.PI / smooth) * amp * (1 + Math.random() * 0.3);
            points.push({x, y});
        }

        let d = `M0,320 L0,${points[0].y}`;
        for (let i = 0; i < points.length - 1; i++) {
            const cx = (points[i].x + points[i+1].x) / 2;
            const cy = (points[i].y + points[i+1].y) / 2;
            d += ` Q${points[i].x},${points[i].y} ${cx},${cy}`;
        }
        d += ` L1440,${points[points.length-1].y} L1440,320 Z`;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', color);
        path.setAttribute('opacity', opacity);
        svg.appendChild(path);
    }

    document.getElementById('code').textContent = svg.outerHTML;
}

function interpolateColor(c1, c2, t) {
    const r1 = parseInt(c1.slice(1,3),16), g1 = parseInt(c1.slice(3,5),16), b1 = parseInt(c1.slice(5,7),16);
    const r2 = parseInt(c2.slice(1,3),16), g2 = parseInt(c2.slice(3,5),16), b2 = parseInt(c2.slice(5,7),16);
    const r = Math.round(r1 + (r2-r1)*t), g = Math.round(g1 + (g2-g1)*t), b = Math.round(b1 + (b2-b1)*t);
    return `rgb(${r},${g},${b})`;
}

function copySVG() { navigator.clipboard.writeText(document.getElementById('wave-svg').outerHTML); }
function downloadSVG() {
    const blob = new Blob([document.getElementById('wave-svg').outerHTML], {type:'image/svg+xml'});
    const a = document.createElement('a'); a.download = 'wave.svg'; a.href = URL.createObjectURL(blob); a.click();
}

document.addEventListener('DOMContentLoaded', generate);
