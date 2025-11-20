import { Container, MantineProvider } from "@mantine/core"
import CardExample from "./components/CardExample/CardExample"
import styles from "./App.module.css"
import "@mantine/core/styles.css"

export default function App() {
  return (
    <MantineProvider>
      <Container strategy="grid" size={400} className={styles.mainContainer}>
        <CardExample />
      </Container>
    </MantineProvider>
  )
}
