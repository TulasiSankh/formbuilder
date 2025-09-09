import React, { useState } from "react"
import "./FormBuilder.css"
import {
  FaHeading,
  FaParagraph,
  FaRegCheckSquare,
  FaRegCircle,
  FaRegCalendarAlt,
  FaRegEnvelope,
  FaSignature,
  FaUpload,
  FaCheck,
  FaRegEyeSlash,
  FaPuzzlePiece,
  FaTable,
} from "react-icons/fa"
import { FiCode, FiGrid } from "react-icons/fi"
import { MdTextFields, MdNumbers, MdTextSnippet, MdOutlineListAlt } from "react-icons/md"
import { BiSquare } from "react-icons/bi"

const fieldsList = [
  { type: "Heading", icon: <FaHeading /> },
  { type: "Paragraph", icon: <FaParagraph /> },
  { type: "Text Field", icon: <MdTextFields /> },
  { type: "Number Field", icon: <MdNumbers /> },
  { type: "Date Field", icon: <FaRegCalendarAlt /> },
  { type: "Email Field", icon: <FaRegEnvelope /> },
  { type: "Text Area", icon: <MdTextSnippet /> },
  { type: "Checkboxes", icon: <FaRegCheckSquare /> },
  { type: "Radio Buttons", icon: <FaRegCircle /> },
  { type: "Select List", icon: <MdOutlineListAlt /> },
  { type: "Hidden Field", icon: <FaRegEyeSlash /> },
  { type: "File Upload", icon: <FaUpload /> },
  { type: "Signature", icon: <FaSignature /> },
  { type: "Snippet", icon: <FiCode /> },
  { type: "reCaptcha", icon: <FiGrid /> },
  { type: "Page Break", icon: <BiSquare /> },
  { type: "Spacer", icon: <FaPuzzlePiece /> },
  { type: "Matrix Field", icon: <FaTable /> },
  { type: "Submit", icon: <FaCheck /> },
]

const uniqueId = () => Math.random().toString(36).substr(2, 9)

const FormBuilder = () => {
  const [rows, setRows] = useState([])
  const [dragging, setDragging] = useState(null)
  const [view, setView] = useState("builder")
  const [formName, setFormName] = useState("")
  const [isNamePromptVisible, setIsNamePromptVisible] = useState(true)

  const renderField = (field) => {
    switch (field.type) {
      case "Heading":
        return <h2>Heading</h2>
      case "Paragraph":
        return <p>This is a paragraph</p>
      case "Text Field":
        return (
          <div className="field-wrapper">
            <label className="field-label">Text Field</label>
            <input type="text" className="form-control" />
          </div>
        )
      case "Number Field":
        return (
          <div className="field-wrapper">
            <label className="field-label">Number Field</label>
            <input type="number" className="form-control" />
          </div>
        )
      case "Date Field":
        return (
          <div className="field-wrapper">
            <label className="field-label">Date Field</label>
            <input type="date" className="form-control" />
          </div>
        )
      case "Email Field":
        return (
          <div className="field-wrapper">
            <label className="field-label">Email Field</label>
            <input type="email" className="form-control" />
          </div>
        )
      case "Text Area":
        return (
          <div className="field-wrapper">
            <label className="field-label">Text Area</label>
            <textarea className="form-control"></textarea>
          </div>
        )
      case "Checkboxes":
        return (
          <div className="field-wrapper">
            <label className="field-label">Checkboxes</label>
            <div>
              <label>
                <input type="checkbox" /> Option 1
              </label>
            </div>
          </div>
        )
      case "Radio Buttons":
        return (
          <div className="field-wrapper">
            <label className="field-label">Radio Buttons</label>
            <div>
              <label>
                <input type="radio" name="radioGroup" /> Option 1
              </label>
            </div>
          </div>
        )
      case "Select List":
        return (
          <div className="field-wrapper">
            <label className="field-label">Select List</label>
            <select className="form-control">
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
          </div>
        )
      case "Hidden Field":
        return <input type="hidden" />
      case "File Upload":
        return (
          <div className="field-wrapper">
            <label className="field-label">File Upload</label>
            <input type="file" className="form-control" />
          </div>
        )
      case "Signature":
        return (
          <div className="field-wrapper">
            <label className="field-label">Signature</label>
            <input type="text" className="form-control" />
          </div>
        )
      case "Snippet":
        return <div className="snippet-field">{'<Snippet>'}</div>
      case "reCaptcha":
        return <div className="recaptcha-field">reCaptcha</div>
      case "Page Break":
        return <hr className="page-break" />
      case "Spacer":
        return <div className="spacer-field"></div>
      case "Matrix Field":
        return <div className="matrix-field">Matrix Field (Table)</div>
      case "Submit":
        return (
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        )
      default:
        return null
    }
  }

  const handleDragStart = (field) => setDragging(field)

  const handleDrop = (rowId, colId) => {
    if (dragging) {
      setRows((prev) =>
        prev.map((row) =>
          row.id === rowId
            ? {
                ...row,
                columns: row.columns.map((col) =>
                  col.id === colId
                    ? { ...col, fields: [...col.fields, { id: uniqueId(), type: dragging.type }] }
                    : col
                ),
              }
            : row
        )
      )
      setDragging(null)
    }
  }

  const addRow = (cols = 2) => {
    const newRow = {
      id: uniqueId(),
      columns: Array.from({ length: cols }, (_, i) => ({
        id: uniqueId(),
        width: 100 / cols,
        fields: [],
      })),
    }
    setRows((prev) => [...prev, newRow])
  }

  const deleteRow = (rowId) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== rowId))
  }

  const deleteColumn = (rowId, colId) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId ? { ...row, columns: row.columns.filter((col) => col.id !== colId) } : row
      )
    )
  }

  const handleWidthChange = (rowId, colId, width) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? { ...row, columns: row.columns.map((col) => (col.id === colId ? { ...col, width } : col)) }
          : row
      )
    )
  }

  const handleNameSubmit = (e) => {
    e.preventDefault()
    if (formName.trim()) {
      setIsNamePromptVisible(false)
    }
  }

  const handleSave = () => {
    console.log("Form Saved:", { formName, rows })
    alert("Form data has been saved! Check the browser console for details.")
  }

  return (
    <div className="builder-layout">
      <aside className="sidebar left">
        <h3>{formName || "Fields"}</h3>
        <div className="field-list">
          {fieldsList.map((field) => (
            <div key={field.type} draggable onDragStart={() => handleDragStart(field)} className="field-item">
              <span>{field.icon}</span> {field.type}
            </div>
          ))}
        </div>
      </aside>

      {isNamePromptVisible ? (
        <div className="form-name-prompt-container">
          <form className="form-name-prompt" onSubmit={handleNameSubmit}>
            <h2>Name your form</h2>
            <p>Please enter a name for your new form to get started.</p>
            <input
              type="text"
              placeholder="Enter form name"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              required
            />
            <button type="submit">Start Building</button>
          </form>
        </div>
      ) : (
        <main className="form-canvas">
          <div className="form-canvas-header">
            <h3>{formName}</h3>
            {view === "builder" ? (
              <>
                <button onClick={() => addRow(1)} className="btn">
                  + 1 Column
                </button>
                <button onClick={() => addRow(2)} className="btn">
                  + 2 Columns
                </button>
                <button onClick={() => addRow(3)} className="btn">
                  + 3 Columns
                </button>
                <button onClick={() => addRow(4)} className="btn">
                  + 4 Columns
                </button>
                <button onClick={() => setView("preview")} className="btn preview-btn">
                  Preview
                </button>
                <button onClick={handleSave} className="btn save-btn">
                  Save Form
                </button>
              </>
            ) : (
              <button onClick={() => setView("builder")} className="btn back-btn">
                Back
              </button>
            )}
          </div>

          <div className="form-canvas-content">
            {view === "preview" ? (
              <form>
                {rows.map((row) => (
                  <div key={row.id} className="form-row">
                    {row.columns.map((col) => (
                      <div key={col.id} className="form-col" style={{ width: `${col.width}%` }}>
                        {col.fields.map((field) => (
                          <div key={field.id} className="form-field">
                            {renderField(field)}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </form>
            ) : (
              rows.map((row) => (
                <div key={row.id} className="form-row">
                  <div className="row-tools">
                    <button className="delete-btn" onClick={() => deleteRow(row.id)}>
                      Delete Row
                    </button>
                  </div>
                  {row.columns.map((col) => (
                    <div
                      key={col.id}
                      className="form-col"
                      style={{ width: `${col.width}%` }}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDrop(row.id, col.id)}
                    >
                      <div className="col-header">
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={col.width}
                          onChange={(e) => handleWidthChange(row.id, col.id, e.target.value)}
                          title="Adjust Width"
                        />
                        <button className="delete-btn small" onClick={() => deleteColumn(row.id, col.id)}>
                          ✖
                        </button>
                      </div>
                      {col.fields.length === 0 ? (
                        <div className="placeholder">➕ Drop field here</div>
                      ) : (
                        col.fields.map((field) => (
                          <div key={field.id} className="form-field">
                            {renderField(field)}
                          </div>
                        ))
                      )}
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </main>
      )}
    </div>
  )
}

export default FormBuilder