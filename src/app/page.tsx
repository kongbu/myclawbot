import TodoList from './components/TodoList';

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[var(--primary)] to-purple-500 bg-clip-text text-transparent mb-2">
            Todo List
          </h1>
          <p className="text-[var(--muted-foreground)]">
            Stay organized, get things done
          </p>
        </header>

        {/* Todo List Component */}
        <TodoList />

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-[var(--muted-foreground)]">
          <p>Double-click to edit • Stored locally in your browser</p>
        </footer>
      </div>
    </main>
  );
}
