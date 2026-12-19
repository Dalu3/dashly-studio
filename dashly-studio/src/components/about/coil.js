// A looped cord: a circle rolling along a line with its pen outside the rim.
export function buildCoil(loops) {
    const steps = loops * 48;
    const path = Array.from({ length: steps + 1 }, (_, step) => {
        const angle = (step / steps) * loops * Math.PI * 2;
        const x = 30 + angle * 10 - Math.sin(angle) * 24;
        const y = 50 + Math.cos(angle) * 42;
        return `${step ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");
    return { path, viewBox: `0 0 ${Math.ceil(60 + loops * Math.PI * 2 * 10)} 100` };
}
