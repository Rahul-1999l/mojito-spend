import { useEffect, useState } from "react"
import TopbarProfile from "../components/TopbarProfile"
import { currencyOptions } from "../data/seedData"

const fallbackRates = {
  USD: { INR: 83.2, EUR: 0.92, GBP: 0.78, USD: 1 },
  INR: { USD: 0.012, EUR: 0.011, GBP: 0.0094, INR: 1 },
  EUR: { USD: 1.08, INR: 90.5, GBP: 0.85, EUR: 1 },
  GBP: { USD: 1.27, INR: 105.8, EUR: 1.17, GBP: 1 },
}

function Currency({ setActivePage }){
  const [amount, setAmount] = useState(100)

  const [fromCurrency, setFromCurrency] = useState("USD")

  const [toCurrency, setToCurrency] = useState("INR")

  const [convertedAmount, setConvertedAmount] = useState(null)

  const [rate, setRate] = useState(null)

  const [loading, setLoading] = useState(false)

  const [usingFallback, setUsingFallback] = useState(false)

  useEffect(() => {
    const convertCurrency = async () => {
      if (!amount || Number(amount) <= 0) {
        setConvertedAmount(null)
        return
      }

      if (fromCurrency === toCurrency) {
        setRate(1)
        setConvertedAmount(Number(amount))
        return
      }

      try {
        setLoading(true)

        setUsingFallback(false)

        const response = await fetch(
          `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
        )

        if (!response.ok) {
          throw new Error("API failed")
        }

        const data = await response.json()

        const liveValue = data.rates[toCurrency]

        setConvertedAmount(liveValue)

        setRate(liveValue / Number(amount))
      } catch (error) {
        const fallbackRate =
          fallbackRates[fromCurrency][toCurrency]

        setRate(fallbackRate)

        setConvertedAmount(
          Number(amount) * fallbackRate
        )

        setUsingFallback(true)
      } finally {
        setLoading(false)
      }
    }

    convertCurrency()
  }, [amount, fromCurrency, toCurrency])

  return (
    <div className="p-4 sm:p-5 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
          CURRENCY_V1.0
        </h1>

        <TopbarProfile setActivePage={setActivePage} />
      </div>

      {/* CONVERTER */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#c2410c] font-black">
            01.
          </span>

          <h2 className="text-lg sm:text-xl md:text-2xl font-black">
            LIVE CONVERTER
          </h2>

          <div className="h-[3px] flex-1 bg-black"></div>
        </div>

        <div className="bg-white p-5 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            <div>
              <label className="text-xs font-black block mb-2">
                AMOUNT
              </label>

              <input
                type="number"
                value={amount}
                min="1"
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border-[3px] border-black p-4 text-2xl md:text-3xl font-black outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-black block mb-2">
                FROM
              </label>

              <select
                value={fromCurrency}
                onChange={(e) =>
                  setFromCurrency(e.target.value)
                }
                className="w-full border-[3px] border-black p-4 text-lg md:text-xl font-black bg-white outline-none"
              >
                {currencyOptions.map((currency) => (
                  <option key={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-black block mb-2">
                TO
              </label>

              <select
                value={toCurrency}
                onChange={(e) =>
                  setToCurrency(e.target.value)
                }
                className="w-full border-[3px] border-black p-4 text-lg md:text-xl font-black bg-white outline-none"
              >
                {currencyOptions.map((currency) => (
                  <option key={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-black text-white p-6 md:p-8 rounded-xl">
            <p className="text-xs font-black text-gray-300 mb-3">
              CONVERTED VALUE
            </p>

            {loading ? (
              <h2 className="text-3xl md:text-5xl font-black">
                FETCHING RATE...
              </h2>
            ) : (
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black break-words">
                {toCurrency}{" "}
                {convertedAmount
                  ? convertedAmount.toFixed(2)
                  : "0.00"}
              </h2>
            )}

            <p className="text-sm font-bold text-gray-400 mt-4">
              {rate
                ? `1 ${fromCurrency} = ${rate.toFixed(
                    4
                  )} ${toCurrency}`
                : "Rate preview"}
            </p>

            {usingFallback && (
              <p className="text-xs font-bold text-[#f97316] mt-3">
                Live API unavailable. Showing fallback estimate.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* COMMON RATES + SETTINGS */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[#c2410c] font-black">
              02.
            </span>

            <h2 className="text-lg sm:text-xl md:text-2xl font-black">
              COMMON RATES
            </h2>

            <div className="h-[3px] flex-1 bg-black"></div>
          </div>

          <div className="bg-white p-5 md:p-8 space-y-4">
            {[
              ["USD → INR", fallbackRates.USD.INR],
              ["EUR → INR", fallbackRates.EUR.INR],
              ["GBP → INR", fallbackRates.GBP.INR],
              ["USD → EUR", fallbackRates.USD.EUR],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between border-b border-gray-200 pb-4"
              >
                <p className="font-black">
                  {label}
                </p>

                <p className="font-black text-[#c2410c]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SETTINGS */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[#c2410c] font-black">
              03.
            </span>

            <h2 className="text-lg sm:text-xl md:text-2xl font-black">
              DEFAULT CURRENCY
            </h2>

            <div className="h-[3px] flex-1 bg-black"></div>
          </div>

          <div className="bg-white p-5 md:p-8">
            <label className="text-xs font-black block mb-2">
              PREFERRED APP CURRENCY
            </label>

            <select className="w-full border-[3px] border-black p-4 text-lg md:text-xl font-black bg-white outline-none">
              {currencyOptions.map((currency) => (
                <option key={currency}>
                  {currency}
                </option>
              ))}
            </select>

            <p className="font-bold text-gray-500 mt-4 text-sm">
              Used for dashboard totals and analytics display.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Currency