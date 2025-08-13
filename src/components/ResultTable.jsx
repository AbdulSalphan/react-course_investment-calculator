import {formatter} from '../util/investment'

export default function ResultTable({results}) {
    return (
        <table id="result">
            <thead>
                <tr>
                    <td>Year</td>
                    <td>Investment Value</td>
                    <td>Interest (Year)</td>
                    <td>Total Interest</td>
                    <td>Invested Capital</td>
                </tr>
            </thead>
            <tbody>
                {results.map(resultRow =>  (
                    <tr>
                        <td>{resultRow.year}</td>
                        <td>{formatter.format(resultRow.valueEndOfYear)}</td>
                        <td>{formatter.format(resultRow.interest)}</td>
                        <td>{formatter.format(resultRow.totalInterest)}</td>
                        <td>{formatter.format(resultRow.annualInvestment)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}