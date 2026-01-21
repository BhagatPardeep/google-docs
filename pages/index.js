import { useRouter } from "next/router"
import { v4 as uuid } from "uuid"

export default function Home() {
  const router = useRouter()

  function createNew() {
    const id = uuid()
    router.push(`/doc/${id}`)
  }

  function uploadFile(e) {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const id = uuid()
      localStorage.setItem(`doc-${id}`, reader.result)
      router.push(`/doc/${id}`)
    }
    reader.readAsText(file)
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Start a document</h1>

        <button onClick={createNew} style={styles.primaryBtn}>
          ➕ Create New Document
        </button>

        <label style={styles.uploadBox}>
          📤 Upload TXT file
          <input
            type="file"
            accept=".txt"
            hidden
            onChange={uploadFile}
          />
        </label>

        <p style={styles.note}>
          No login required · Auto save coming next
        </p>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  card: {
    background: "#fff",
    padding: "32px",
    width: "100%",
    maxWidth: "420px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,.1)",
    textAlign: "center"
  },
  title: {
    marginBottom: "24px"
  },
  primaryBtn: {
    width: "100%",
    padding: "14px",
    background: "#1a73e8",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "16px"
  },
  uploadBox: {
    display: "block",
    padding: "14px",
    border: "2px dashed #ccc",
    borderRadius: "8px",
    cursor: "pointer"
  },
  note: {
    marginTop: "16px",
    fontSize: "13px",
    color: "#666"
  }
}
