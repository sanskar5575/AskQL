import Explaination from "./Explaination";
import SqlResult from "./SqlResult";

function QueryResponse({ sql, explanation, onExplain }) {
    return (
        <div className="max-w-5xl mx-auto py-10">
            <SqlResult
                sql={sql}
                onExplain={onExplain}
            />
            <Explaination explanation={explanation} />
        </div>
    );
}

export default QueryResponse;