import './DataTable.css'

function DataTable({
    tableHead = ["Coluna 1", "Coluna 2", "Coluna ...", "Coluna N"],
    tableRows = [
        ["---", "---", "---", "---"],
        ["---", "---", "---", "---"],
        ["---", "---", "---", "---"]
    ],
}) {

    return (
        <>
            <table className='data-table'>
                <thead>
                    <tr>
                        {tableHead.map((head, idx) => (
                            <th key={idx}>{head}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {
                    tableRows.map((row, key)=>(
                        <tr key = {key}>
                            {row.map((column, key2)=>(
                                <td key={key2}>
                                    {column}
                                </td>
                            ))}
                        </tr>
                    ))
                    }
                </tbody>
            </table>
        </>
    )
}
export default DataTable;