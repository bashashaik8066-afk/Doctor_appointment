import "./index.css"

function Main(props) {
    const { client } = props;
    const { title, date } = client;
    
    return (
        <div className="appointment-card">
            <h3>{title}</h3>
            <p>{date}</p>
        </div>
    )
}

export default Main;
