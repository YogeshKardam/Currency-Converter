import { useState } from 'react'
import InputBox from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'


function App() {
  
  const [amount, setAmount] = useState(1)
  const [convertedAmount, setConvertedAmount] = useState('')
  const [from , setFrom] = useState('usd')
  const [to, setTo] = useState('inr')
  const CurrencyInfo = useCurrencyInfo(from)


  function convertCurrency() {
    setConvertedAmount(Number(amount * Number(CurrencyInfo[to])).toFixed(2))
  }

  function swap() {
    setAmount(convertedAmount)
    setConvertedAmount(amount)
    setFrom(to)
    setTo(from)
  }

  return (
    <>
      <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/28975776/pexels-photo-28975776.jpeg')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                           
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amountDisabled={false}
                                amountValue={amount}
                                onAmountChange={(e) => setAmount(e.target.value)}
                                Options={
                                    Object.keys(CurrencyInfo).map((currency, index) => {
                                    return (
                                        <option key={index} value={currency}>
                                            {currency.toUpperCase()}
                                        </option>
                                    )})}  
                                selectedOption={from}
                                onChangeOption={(e) => setFrom(e.target.value)}    
                                
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                                
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amountDisabled={true}
                                amountValue={convertedAmount}
                                onAmountChange={(e) => setConvertedAmount(e.target.value)}
                                Options={
                                    Object.keys(CurrencyInfo).map((currency, index) => {
                                    return (
                                        <option key={index} value={currency}>
                                            {currency.toUpperCase()}
                                        </option>
                                    )})} 
                                selectedOption={to}
                                onChangeOption={(e) => setTo(e.target.value)}

                            
                                 
                                
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
                        onClick={() => {
                        convertCurrency()
                        }}
                        >
                            Convert {from.toUpperCase()} to {to.toUpperCase()} 
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </>
  )

  
}


export default App
