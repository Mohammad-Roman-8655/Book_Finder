import React, { useEffect, useMemo, useReducer, useState } from 'react'; // + useState
import SearchBar from './components/SearchBar'
import AdvancedFilters from './components/AdvancedFilters'
import ResultsHeader from './components/ResultsHeader'
import Results from './components/Results'
import DetailsModal from './components/DetailsModal'
import ReadingList from './components/ReadingList'
import ViewToggle from './components/ViewToggle'
import useDebounced from './hooks/useDebounced'
import { LANGS, SORTS, loadReadingList, saveReadingList, minimalItem, PAGE_SIZE, coverUrl } from './utils/helpers'
import { buildSearchUrl, searchBooks } from './utils/api.jsx'



const initialState = {
query: { title: '', author: '', subject: '', isbn: '', language: '', sort: SORTS[0].key },
page: 1,
total: 0,
results: [],
loading: false,
error: '',
view: 'grid',
modal: null,
reading: loadReadingList(),
}


function reducer(state, action) {
switch (action.type) {
case 'SET_FIELD':
return { ...state, page: 1, query: { ...state.query, [action.key]: action.value } }
case 'SET_PAGE':
return { ...state, page: action.page }
case 'SET_VIEW':
return { ...state, view: action.view }
case 'FETCH_START':
return { ...state, loading: true, error: '' }
case 'FETCH_SUCCESS':
return { ...state, loading: false, results: action.results, total: action.total, error: '' }
case 'FETCH_ERROR':
return { ...state, loading: false, error: action.error }
case 'OPEN_MODAL':
return { ...state, modal: action.doc }
case 'CLOSE_MODAL':
return { ...state, modal: null }
case 'ADD_READING': {
const exists = state.reading.find((x) => x.key === action.item.key)
const reading = exists ? state.reading : [action.item, ...state.reading].slice(0, 100)
saveReadingList(reading)
return { ...state, reading }
}
case 'REMOVE_READING': {
const reading = state.reading.filter((x) => x.key !== action.key)
saveReadingList(reading)
return { ...state, reading }
}
default:
return state
}
}


export default function App() {
    const [state, dispatch] = useReducer(reducer, initialState);
  const { query, page, total, results, loading, error, view, modal, reading } = state;

  const searchData = useMemo(() => {
    return buildSearchUrl({ ...query, page });
  }, [query, page]);

  const debouncedSearch = useDebounced(searchData, 500);

  useEffect(() => {
    const fetchData = async () => {
      if (!query.title?.trim() && !query.author?.trim() && !query.subject?.trim() && !query.isbn?.trim()) {
        return;
      }

      dispatch({ type: 'FETCH_START' });
      try {
        if (!debouncedSearch?.url) {
          dispatch({ type: 'FETCH_SUCCESS', results: [], total: 0 });
          return;
        }

        const data = await searchBooks(debouncedSearch.url);
        dispatch({
          type: 'FETCH_SUCCESS',
          results: data.docs || [],
          total: data.numFound || 0
        });
      } catch (err) {
        dispatch({ type: 'FETCH_ERROR', error: err.message });
      }
    };

    fetchData();
  }, [debouncedSearch, query]);

  const totalPages = Math.min(100, Math.ceil(total / PAGE_SIZE));


return (
<div className="min-h-screen bg-neutral-50 text-neutral-900">
<header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
<div className="mx-auto max-w-7xl px-4 py-4 flex items-center gap-3">
<div className="h-10 w-10 rounded-2xl bg-black text-white grid place-items-center font-bold">BF</div>
<div className="flex-1">
<h1 className="text-xl sm:text-2xl font-bold">Book Finder</h1>
<p className="text-sm text-neutral-600">Search Open Library by title, author, subject, or ISBN. Save favorites to your Reading List.</p>
</div>
<ViewToggle view={view} onChange={(v) => dispatch({ type: 'SET_VIEW', view: v })} />
</div>
</header>


<main className="mx-auto max-w-7xl px-4 py-6 grid lg:grid-cols-[1fr_320px] gap-6">
<section>
<SearchBar
      value={query.title}
      onChange={(v) => dispatch({ type: 'SET_FIELD', key: 'title', value: v })}
      onClear={() => dispatch({ type: 'SET_FIELD', key: 'title', value: '' })}
      onSubmit={() => {
        // reset to page 1
        dispatch({ type: 'SET_PAGE', page: 1 });
      }}
    />


<AdvancedFilters query={query} onChange={(k, v) => dispatch({ type: 'SET_FIELD', key: k, value: v })} />


{error && (<div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">{error}</div>)}


<ResultsHeader total={total} page={page} totalPages={totalPages} onPage={(p) => dispatch({ type: 'SET_PAGE', page: p })} />


<Results
docs={results}
loading={loading}
view={view}
onOpen={(doc) => dispatch({ type: 'OPEN_MODAL', doc })}
onSave={(doc) => dispatch({ type: 'ADD_READING', item: minimalItem(doc) })}
/>
</section>


<aside className="lg:sticky lg:top-20 h-max">
<ReadingList
items={reading}
onOpen={(doc) => dispatch({ type: 'OPEN_MODAL', doc })}
onRemove={(key) => dispatch({ type: 'REMOVE_READING', key })}
/>
</aside>
</main>


{modal && (
<DetailsModal doc={modal} onClose={() => dispatch({ type: 'CLOSE_MODAL' })} onSave={() => dispatch({ type: 'ADD_READING', item: minimalItem(modal) })} />
)}


<footer className="mx-auto max-w-7xl px-4 pb-10 pt-4 text-xs text-neutral-500">
<p>Data from Open Library. Demo for the Aganitha Take-Home exercise. Built with React and Tailwind.</p>
</footer>
</div>
)
}