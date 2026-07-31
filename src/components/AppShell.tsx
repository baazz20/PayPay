import { useCallback, useMemo, useState } from 'react'
import { TopHeader } from './TopHeader'
import { MainSearch } from './MainSearch'
import { QuickSuggestions } from './QuickSuggestions'
import { RecentServices } from './RecentServices'
import { PopularServices } from './PopularServices'
import { SearchResults } from './SearchResults'
import { CategoryView } from './CategoryView'
import { GroupView } from './GroupView'
import { PaymentModal } from './PaymentModal'
import { Footer } from './Footer'
import type { Service } from '../types'
import { filterServices, getRecentServices, popularServices, searchAll, getServicesByCategory } from '../data'
import './AppShell.css'

export function AppShell() {
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedGroup, setSelectedGroup] = useState<Service | null>(null)
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null)

  const searchResults = useMemo(() => searchAll(query), [query])
  const results = useMemo(() => filterServices(query), [query])
  const recent = useMemo(() => getRecentServices(), [])
  const displayed = query ? results : showAll ? popularServices : popularServices.slice(0, 8)
  const isSearching = query.trim().length > 0
  const viewingGroup = !isSearching && selectedGroup !== null
  const viewingCategory = !isSearching && selectedCategoryId !== null && selectedGroup === null
  const viewingAll = !isSearching && showAll && selectedGroup === null && selectedCategoryId === null

  const handleSearch = useCallback((q: string) => {
    setQuery(q)
  }, [])

  const handleSelectServiceByService = useCallback((service: Service) => {
    if (service.isGroup && service.children) {
      setSelectedGroup(service)
    } else {
      setSelectedService(service)
    }
  }, [])

  const handleSelectServiceById = useCallback((id: string) => {
    const all = filterServices('')
    const found = all.find(s => s.id === id) || all.flatMap(s => s.children || []).find(c => c.id === id)
    if (found) {
      setQuery('')
      if (found.isGroup && found.children) {
        setSelectedGroup(found)
      } else {
        setSelectedService(found)
      }
    }
  }, [])

  const handleSelectCategory = useCallback((categoryId: string) => {
    setQuery('')
    setSelectedCategoryId(categoryId)
  }, [])

  const handleClearSearch = useCallback(() => {
    setQuery('')
  }, [])

  const handleBackFromGroup = useCallback(() => {
    setSelectedGroup(null)
  }, [])

  const handleBackFromCategory = useCallback(() => {
    setSelectedCategoryId(null)
  }, [])

  const handleBackFromAll = useCallback(() => {
    setShowAll(false)
  }, [])

  const activeCategory = useMemo(() => {
    if (!selectedCategoryId) return null
    const groups = getServicesByCategory()
    return groups.find(g => g.category.id === selectedCategoryId) || null
  }, [selectedCategoryId])

  return (
    <div className="appshell">
      <TopHeader onMenuToggle={() => {}} />

      <main className="appshell-content">
        {viewingGroup && selectedGroup ? (
          <GroupView
            group={selectedGroup}
            onSelect={handleSelectServiceByService}
            onBack={handleBackFromGroup}
          />
        ) : viewingCategory && activeCategory ? (
          <CategoryView
            initialCategory={activeCategory.category.id}
            onSelect={handleSelectServiceByService}
            onBack={handleBackFromCategory}
          />
        ) : viewingAll ? (
          <CategoryView
            onSelect={handleSelectServiceByService}
            onBack={handleBackFromAll}
          />
        ) : (
          <>
            <div className="appshell-hero" key="hero">
              <h1 className="appshell-title">Que souhaitez-vous payer ?</h1>
              <p className="appshell-subtitle">
                Recherchez une entreprise, une facture ou un service.
              </p>
            </div>

            <MainSearch value={query} onChange={setQuery} />

            {isSearching ? (
              <SearchResults
                query={query}
                results={searchResults}
                onSelectService={handleSelectServiceById}
                onSelectCategory={handleSelectCategory}
                onClear={handleClearSearch}
              />
            ) : (
              <>
                <QuickSuggestions onSelect={handleSearch} key="suggestions" />

                <RecentServices services={recent} onSelect={handleSelectServiceByService} key="recent" />

                <PopularServices
                  services={displayed}
                  onSelect={handleSelectServiceByService}
                  key="popular"
                />

                {!showAll && popularServices.length > 8 && (
                  <div className="appshell-show-all-wrapper" key="showall">
                    <button
                      type="button"
                      className="appshell-show-all"
                      onClick={() => setShowAll(true)}
                    >
                      Voir tous les services
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>

      <Footer />

      {selectedService && (
        <PaymentModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  )
}
