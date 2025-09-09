import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const SimpleChart = ({ data, labels, title, type, color = '#3B82F6' }) => {
    // Validate data to prevent NaN errors
    const validData = data.filter(value => !isNaN(value) && isFinite(value));
    const validLabels = labels.slice(0, validData.length);
    if (validData.length === 0) {
        return (_jsx("div", { className: "h-64 flex items-center justify-center text-gray-500 dark:text-gray-400", children: _jsx("p", { children: "No data available" }) }));
    }
    const maxValue = Math.max(...validData, 1);
    const minValue = Math.min(...validData, 0);
    const renderBarChart = () => (_jsx("div", { className: "h-64 flex items-end justify-between space-x-2", children: validData.map((value, index) => (_jsxs("div", { className: "flex flex-col items-center flex-1", children: [_jsx("div", { className: "w-full bg-blue-500 rounded-t", style: {
                        height: `${((value - minValue) / (maxValue - minValue)) * 200}px`,
                        backgroundColor: color,
                    } }), _jsx("div", { className: "text-xs text-gray-500 dark:text-gray-400 mt-2 text-center", children: validLabels[index] })] }, index))) }));
    const renderLineChart = () => (_jsxs("div", { className: "h-64 relative", children: [_jsx("svg", { className: "w-full h-full", children: _jsx("polyline", { fill: "none", stroke: color, strokeWidth: "2", points: validData.map((value, index) => {
                        const x = (index / (validData.length - 1)) * 100;
                        const y = 100 - (((value - minValue) / (maxValue - minValue)) * 100);
                        return `${x},${y}`;
                    }).join(' ') }) }), _jsx("div", { className: "absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 dark:text-gray-400", children: validLabels.map((label, index) => (_jsx("span", { className: "text-center", children: label }, index))) })] }));
    const renderPieChart = () => {
        const total = validData.reduce((sum, value) => sum + value, 0);
        if (total === 0) {
            return (_jsx("div", { className: "h-64 flex items-center justify-center text-gray-500 dark:text-gray-400", children: _jsx("p", { children: "No data to display" }) }));
        }
        let currentAngle = 0;
        return (_jsxs("div", { className: "h-64 flex items-center justify-center", children: [_jsx("svg", { className: "w-48 h-48", children: validData.map((value, index) => {
                        const percentage = (value / total) * 100;
                        const angle = (percentage / 100) * 360;
                        // Ensure valid coordinates
                        const x1 = 50 + 40 * Math.cos((currentAngle * Math.PI) / 180);
                        const y1 = 50 + 40 * Math.sin((currentAngle * Math.PI) / 180);
                        const x2 = 50 + 40 * Math.cos(((currentAngle + angle) * Math.PI) / 180);
                        const y2 = 50 + 40 * Math.sin(((currentAngle + angle) * Math.PI) / 180);
                        const largeArcFlag = angle > 180 ? 1 : 0;
                        const pathData = [
                            `M 50 50`,
                            `L ${x1.toFixed(2)} ${y1.toFixed(2)}`,
                            `A 40 40 0 ${largeArcFlag} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
                            'Z'
                        ].join(' ');
                        currentAngle += angle;
                        return (_jsx("path", { d: pathData, fill: `hsl(${(index * 60) % 360}, 70%, 60%)`, stroke: "white", strokeWidth: "2" }, index));
                    }) }), _jsx("div", { className: "ml-4", children: validLabels.map((label, index) => (_jsxs("div", { className: "flex items-center space-x-2 text-sm", children: [_jsx("div", { className: "w-3 h-3 rounded", style: { backgroundColor: `hsl(${(index * 60) % 360}, 70%, 60%)` } }), _jsx("span", { className: "text-gray-600 dark:text-gray-400", children: label }), _jsx("span", { className: "text-gray-900 dark:text-white font-medium", children: validData[index] })] }, index))) })] }));
    };
    return (_jsxs("div", { className: "card", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: title }), _jsxs("div", { className: "h-64", children: [type === 'bar' && renderBarChart(), type === 'line' && renderLineChart(), type === 'pie' && renderPieChart()] })] }));
};
export default SimpleChart;
