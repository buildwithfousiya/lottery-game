import Lottery from "./Lottery";

export default function App() {

    let winCondition = (ticket) => {
    return ticket[0] === 0;
    };

    return (
        <>
            <Lottery n={3} winCondition={winCondition}/>
        </>
    );
}   