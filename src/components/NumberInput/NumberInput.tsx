import { useState, type SubmitEvent } from "react";
import { validateNumber } from "../../utils/validateNumber";
import "./NumberInput.css";

type Props = {
  onSubmit: (value: number) => void;
};

export function NumberInput({ onSubmit }: Props) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const error = validateNumber(value);

    if (error) {
      alert(error);
      return;
    }

    onSubmit(Number(value));
  };

  return (
    <form onSubmit={handleSubmit} className="number-form">
      <label>Enter number</label>

      <div className="input-row">
        <input
          className="number-input"
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. 1982"
        />

        <button className="generate-button" type="submit">
          Generate
        </button>
      </div>
    </form>
  );
}
