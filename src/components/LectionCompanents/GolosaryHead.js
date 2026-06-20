function GolossaryHead(props) {
    const handleClick = (event) => {
        props.updateActivePage(event.target.innerHTML.trim());
    }
    let headArr = props.list.map((item) =>
    Object.keys(item)[0][0].toUpperCase());

    headArr = [... new Set(headArr)].sort();

    const head =  headArr.map((item, index) => 
    <span key={index} onClick={handleClick} className={item === props.activePage ? "activve": ""}>{item}</span>)

    return (
        <div>
            {head}
        </div>
    )
}
export default GolossaryHead