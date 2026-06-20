import * as d3 from "d3";
import { useEffect, useRef, useState } from "react";

const ChartDraw = (props) => {
    const chartRef = useRef(null);
    
    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);

    // заносим в состояния ширину и высоту svg-элемента
    useEffect(() => {
        const svg = d3.select(chartRef.current);      
        setWidth(parseFloat(svg.style('width')));
        setHeight(parseFloat(svg.style('height')));
    }); 

    // задаем отступы в svg-элементе
    const margin = {
        top: 10, 
        bottom: 60, 
        left: 40, 
        right: 10
    };
        
    // вычисляем ширину и высоту области для вывода графиков
    const boundsWidth = width - margin.left - margin.right;
    const boundsHeight = height - margin.top - margin.bottom;

    let numbers = [];

    if (props.oy[0]){
        for (let item of props.data){
            numbers.push(item.values[1]);
        }
    }

    if (props.oy[1]) {
        for (let item of props.data){
            numbers.push(item.values[0]);
        }
    }

    let minOfALl = Math.min(...numbers);
    let maxofAll = Math.max(...numbers);
    
    const scaleX = d3
        .scaleBand()
        .domain(props.data.map(d => d.labelX))
        .range([0, boundsWidth])
    const scaleY = d3
        .scaleLinear()
        .domain([minOfALl*0.83, maxofAll * 1.1])
        .range([boundsHeight, 0]);

    useEffect (() => {
        const svg = d3.select(chartRef.current);
        svg.selectAll("*").remove();

        svg
            .append("rect")
            .attr("x", margin.left)
            .attr("y", margin.top)
            .attr("width", boundsWidth)
            .attr("height", boundsHeight)
            .style("fill", "white");

        const xAxis = d3.axisBottom(scaleX);     
        svg.append("g")
            .attr("transform", `translate(${margin.left}, ${height - margin.bottom})`)
            .call(xAxis)
            .selectAll("text") 
            .style("text-anchor", "end")
            .attr("dx", "-.8em")
            .attr("dy", ".15em")
            .attr("transform", d => "rotate(-30)");

        // Ось Y
        const yAxis = d3.axisLeft(scaleY);
        svg.append("g")
            .attr("transform", `translate(${margin.left}, ${margin.top})`)
            .call(yAxis);
        
        if (props.type === "Точечная диаграмма") {
            //Максимум красные
            if (props.oy[0]) {
                for (let item of props.data) {
                    let center = scaleX(item.labelX) + scaleX.bandwidth() / 2;
                    svg.append("circle")
                        .attr("r", 5)
                        .attr("cx", center + 4 + margin.left)
                        .attr("cy", scaleY(item.values[1]) + margin.top)
                        .style("fill", "red");
                }
            }

            if (props.oy[1]) {
                for (let item of props.data) {
                    let center = scaleX(item.labelX) + scaleX.bandwidth() / 2;
                    svg.append("circle")
                        .attr("r", 5)
                        .attr("cx", center - 4 + margin.left)  // → вправо на 4 пикселя
                        .attr("cy", scaleY(item.values[0]) + margin.top)
                        .style("fill", "blue");
                }
            }
        } else {
            let barWidth = scaleX.bandwidth() / 2;
            
            if (props.oy[0]) {
                for (let item of props.data) {
                    let center = scaleX(item.labelX) + scaleX.bandwidth() / 2;
                    svg.append("rect")
                        .attr("x", center + margin.left)
                        .attr("y", scaleY(item.values[1]) + margin.top)
                        .attr("width", barWidth - 1)
                        .attr("height", boundsHeight - scaleY(item.values[1]))
                        .style("fill", "red");
                }
            }

            if (props.oy[1]) {
                for (let item of props.data) {
                    let center = scaleX(item.labelX) + scaleX.bandwidth() / 2;
                    svg.append("rect")
                        .attr("x", center - barWidth + margin.left)
                        .attr("y", scaleY(item.values[0]) + margin.top)
                        .attr("width", barWidth - 1)
                        .attr("height", boundsHeight - scaleY(item.values[0]))
                        .style("fill", "blue");
                }
            }
        }
    },[scaleX, scaleY, props.data, props.oy, props.type])
//тригеры при которых будем useEffect применять
    return (
        <svg ref={chartRef}></svg>
    );
}

export default ChartDraw;