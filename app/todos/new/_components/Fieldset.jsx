import React from "react";

const Fieldset = ({ subj, key, onChange }) => {
  return (
    <fieldset>
      <label htmlFor={key}>{subj} :</label>
      <input
        type="text"
        id={key}
        onChange={(e) => onChange(e.target.value)}
        value={title}
      />
    </fieldset>
  );
};

export default Fieldset;
