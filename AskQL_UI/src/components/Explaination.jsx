import React from 'react'

const Explaination = ({ explanation }) => {
    return (
        <div>{explanation && (
            <div
                className="
            mt-6
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            p-6
          "
            >
                <h3 className="text-xl font-bold mb-4">
                    SQL Explanation
                </h3>

                <p className="text-zinc-300 leading-7">
                    {explanation}
                </p>
            </div>
        )}</div>
    )
}

export default Explaination