"use client";

import { useState } from "react";

export default function Home() {

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState<
  {
  description: string;
  amount: string;
  members: string;
  payer: string;
}[]
  >([]);
  const [members, setMembers] = useState("");
  const [payer, setPayer] = useState("");
  const [aiText, setAiText] = useState("");

  const parseWithAI = async () => {

  if (!aiText) {
    alert("Enter expense sentence");
    return;
  }

  try {

    const response = await fetch("/api/parse", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        text: aiText,
      }),
    });

    const result = await response.json();

    const parsedData = JSON.parse(result.data);

    setDescription(parsedData.description);
    setAmount(parsedData.amount);
    setMembers(parsedData.members);
    setPayer(parsedData.payer);

  } catch (error) {

    alert("AI parsing failed");

  }
};
  const addExpense = () => {

    if (!description || !amount) {
      alert("Please fill all fields");
      return;
    }

   const newExpense = {
  description,
  amount,
  members,
  payer,
};

    setExpenses([...expenses, newExpense]);

    setDescription("");
    setAmount("");
    setMembers("");
    setPayer("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-6">

      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center">
          Smart Expense Splitter
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Split expenses easily with friends
        </p>

        <div className="mt-6 space-y-4">
          {/* <input
  type="text"
  placeholder="Describe expense with AI..."
  value={aiText}
  onChange={(e) => setAiText(e.target.value)}
  className="w-full border rounded-lg p-3"
/>

<button
  onClick={parseWithAI}
  className="w-full bg-blue-600 text-white p-3 rounded-lg"
>
  Parse with AI
</button> */}

          <input
            type="text"
            placeholder="Expense description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border rounded-lg p-3"
          />
          <input
  type="text"
  placeholder="Members (comma separated)"
  value={members}
  onChange={(e) => setMembers(e.target.value)}
  className="w-full border rounded-lg p-3"
/>

<input
  type="text"
  placeholder="Who Paid?"
  value={payer}
  onChange={(e) => setPayer(e.target.value)}
  className="w-full border rounded-lg p-3"
/>


          <button
            onClick={addExpense}
            className="w-full bg-black text-white p-3 rounded-lg"
          >
            Add Expense
          </button>

        </div>

        <div className="mt-6 bg-blue-600 hover:bg-blue-600 transition text-white p-4 rounded-xl text-center">

  <p className="text-sm">
    Total Expenses
  </p>

  <h2 className="text-3xl font-bold mt-2">
    ₹{" "}
    {expenses.reduce(
      (total, expense) => total + Number(expense.amount),
      0
    )}
  </h2>

</div>
        <div className="mt-8">

          <h2 className="text-xl font-semibold mb-4">
            Expense History
          </h2>

          <div className="space-y-3">

            {expenses.map((expense, index) => (
              <div
                key={index}
                className="bg-white border shadow-sm p-4 rounded-xl flex justify-between items-center"
              >
                <div>
  <p className="font-medium">
    {expense.description}
  </p>

  <p className="text-sm text-gray-500">
    Split between: {expense.members}
  </p>
  <p className="text-sm text-green-600">
  Paid by: {expense.payer}
</p>
</div>

                <span>₹ {expense.amount}</span>
              </div>
            ))}

          </div>

        </div>
<div className="mt-8">

  <h2 className="text-xl font-semibold mb-4">
    Who Owes Whom
  </h2>

  <div className="space-y-3">

    {expenses.map((expense, index) => {

      const membersArray = expense.members
        .split(",")
        .map((member) => member.trim());

      const splitAmount =
        Number(expense.amount) / membersArray.length;

      return membersArray
        .filter(
          (member) =>
            member.toLowerCase() !==
            expense.payer.toLowerCase()
        )
        .map((member, i) => (
          <div
            key={`${index}-${i}`}
            className="bg-green-100 border border-green-300 p-4 rounded-lg"
          >
            <p>
              <span className="font-semibold">
                {member}
              </span>{" "}
              owes{" "}
              <span className="font-semibold">
                {expense.payer}
              </span>{" "}
              ₹{splitAmount}
            </p>
          </div>
        ));
    })}

  </div>

</div>
      </div>

    </main>
  );
}