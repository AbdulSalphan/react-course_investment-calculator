export default function InputForm({inputHandler}) {
    return (
        <div id="user-input">
            <div className="input-group">
                <p>
                    <label htmlFor="InitialInvestment">Initial Investment</label>
                    <input type="number" onChange={inputHandler} name="initialInvestment" id="InitialInvestment" />
                </p>
                <p>
                    <label htmlFor="AnnualInvestment">Annual Investment</label>
                    <input type="number" onChange={inputHandler} name="annualInvestment" id="AnnualInvestment" />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label htmlFor="ExpectedReturn">Expected Return</label>
                    <input type="number" onChange={inputHandler} name="expectedReturn" id="ExpectedReturn" />
                </p>
                <p>
                    <label htmlFor="Duration">Duration</label>
                    <input type="number" onChange={inputHandler} name="duration" id="Duration" />
                </p>
            </div>
        </div>
    )
}