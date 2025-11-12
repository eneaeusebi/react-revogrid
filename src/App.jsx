import ColumnCollapse from "./components/ColumnCollapse.jsx";
import FilterAdvanced from "./components/FilterAdvanced.jsx";
import HeaderFilter from "./components/HeaderFilter.jsx";


function App() {

  return (
    <div className="app-container">
      <header>
        <h1>React revogrid</h1>
      </header>
          <main>
            <section>
              <p>First line header filter doesn't show: https://pro.rv-grid.com/guides/filter-header/</p>
              <HeaderFilter/>
            </section>
            <section>
              <p>Localization override doesn't take effect</p>
              <p>Advanced Filter customization: Different attemps like Customize selection, Custom Render, or selection https://pro.rv-grid.com/guides/filter-header/</p>
              <FilterAdvanced/>
            </section>
            <section>
              <p>Column collapse https://pro.rv-grid.com/guides/column-collapse/</p>
              <ColumnCollapse/>
            </section>
          </main>
        </div>
  );
}

export default App;
