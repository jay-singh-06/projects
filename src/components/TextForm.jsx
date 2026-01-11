import React, { useState } from "react";

export default function TextForm(props) {
  const handleUpClick = () => {
    // console.log("Uppercase was clicked"+text);
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to upperCase", "success");
  };

  const handleLoClick = () => {
    // console.log("Uppercase was clicked"+text);
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to LowerCase", "success");
  };

  const handleOnChange = (event) => {
    // console.log("on Click")
    setText(event.target.value);
  };

  const handleCopy = () => {
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("copied to clipboard!", "success");
    document.getSelection().removeAllRanges();
  };

  const handleExtraSpace = () => {
    let newText = text.split(/[]+/);
    setText(newText.join(""));
    props.showAlert("Extra spaces removed!", "success");
  };

  const [text, setText] = useState("");

  return (
    <>
      <h1 className="mb-4">{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          id="myBox"
          rows="8"
        ></textarea>
        <button
          type="button"
          disabled={text.length == 0}
          className="btn btn-primary mx-1 my-1"
          onClick={handleUpClick}
        >
          Convert To UpperCase
        </button>
        <button
          type="button"
          disabled={text.length === 0}
          className="btn btn-primary mx-1 my-1"
          onClick={handleLoClick}
        >
          Convert To LowerCase
        </button>
        <button
          type="button"
          disabled={text.length === 0}
          className="btn btn-primary mx-1 my-1"
          onClick={handleCopy}
        >
          {" "}
          copy Text{" "}
        </button>
        <button
          type="button"
          disabled={text.length === 0}
          className="btn btn-primary mx-1 my-1"
          onClick={handleExtraSpace}
        >
          {" "}
          Remove Extra Space{" "}
        </button>
      </div>
      <div className="container my-3">
        <h1>Your text Summary</h1>
        <p>
          {text.trim() === "" ? 0 : text.trim().split(/\s+/).length} words and{" "} {text.length} characters
        </p>
        <p>
          {0.008 *
            text.split("").filter((element) => {
              return element.length !== 0;
            }).length}{" "}
          minutes to read
        </p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Nothing to preview"}</p>
      </div>
    </>
  );
}
