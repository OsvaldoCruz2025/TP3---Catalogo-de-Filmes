import React, { useState, useEffect, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  RefreshControl,
  Alert,
  TouchableOpacity,
  Image,
} from "react-native";

// ========================================
// DADOS DOS FILMES
// ========================================
const moviesData = [
  {
    id: 1,
    title: "O Poderoso Chefão",
    year: "1972",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    rating: "8.7",
    overview:
      "Don Vito Corleone é o chefe de uma 'família' de Nova York que está feliz, porque Connie, sua filha, se casou com Carlo.",
  },
  {
    id: 2,
    title: "A Lista de Schindler",
    year: "1993",
    poster: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
    rating: "8.6",
    overview:
      "A história de Oskar Schindler, um empresário alemão que salvou mais de mil judeus do Holocausto.",
  },
  {
    id: 3,
    title: "O Cavaleiro das Trevas",
    year: "2008",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: "8.5",
    overview:
      "Após dois anos desde o surgimento do Batman, os criminosos de Gotham City têm muito o que temer.",
  },
  {
    id: 4,
    title: "Pulp Fiction",
    year: "1994",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    rating: "8.5",
    overview:
      "Assassino que trabalha para a máfia se apaixona pela esposa de seu chefe quando é convidado a acompanhá-la.",
  },
  {
    id: 5,
    title: "Forrest Gump",
    year: "1994",
    poster: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
    rating: "8.4",
    overview:
      "Quarenta anos de história dos Estados Unidos, vistos pelos olhos de Forrest Gump.",
  },
  {
    id: 6,
    title: "Inception",
    year: "2010",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    rating: "8.4",
    overview:
      "Dom Cobb é um ladrão com a rara habilidade de roubar segredos do inconsciente.",
  },
  {
    id: 7,
    title: "Matrix",
    year: "1999",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    rating: "8.2",
    overview:
      "Um jovem programador é atormentado por estranhos pesadelos nos quais sempre está conectado por cabos.",
  },
  {
    id: 8,
    title: "Os Bons Companheiros",
    year: "1990",
    poster: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    rating: "8.3",
    overview:
      "Henry Hill um garoto fascínado pelo estilo de vida dos gângsteres se junta à máfia.",
  },
  {
    id: 9,
    title: "Interestelar",
    year: "2014",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: "8.3",
    overview:
      "As reservas naturais da Terra estão chegando ao fim e um grupo de astronautas recebe a missão.",
  },
  {
    id: 10,
    title: "O Rei Leão",
    year: "1994",
    poster: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    rating: "8.3",
    overview: "Simba é um jovem leão cujo destino é se tornar o rei da selva.",
  },
  {
    id: 11,
    title: "De Volta para o Futuro",
    year: "1985",
    poster: "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
    rating: "8.3",
    overview:
      "Marty McFly é acidentalmente enviado de volta no tempo de 1985 para 1955.",
  },
  {
    id: 12,
    title: "Gladiador",
    year: "2000",
    poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    rating: "8.2",
    overview:
      "Maximus é um poderoso general romano, amado pelo povo e pelo imperador Marcus Aurelius.",
  },
  {
    id: 13,
    title: "Os Vingadores",
    year: "2012",
    poster: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    rating: "7.9",
    overview:
      "Loki ganha acesso ao poder ilimitado do cubo cósmico ao roubá-lo de dentro das instalações da S.H.I.E.L.D.",
  },
  {
    id: 14,
    title: "Homem-Aranha: Sem Volta Para Casa",
    year: "2021",
    poster: "https://image.tmdb.org/t/p/w500/fVzXp3NwovUlLe7fvoRynCmBPNc.jpg",
    rating: "8.1",
    overview:
      "Peter Parker tem sua identidade secreta revelada e pede ajuda ao Doutor Estranho.",
  },
  {
    id: 15,
    title: "Avatar",
    year: "2009",
    poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    rating: "7.8",
    overview:
      "Jake Sully é um ex-fuzileiro naval que foi ferido e paralisado em combate na Terra.",
  },
  {
    id: 16,
    title: "Titanic",
    year: "1997",
    poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    rating: "7.9",
    overview:
      "Um artista pobre e uma jovem rica se conhecem e se apaixonam na fatídica jornada do Titanic.",
  },
  {
    id: 17,
    title: "Jurassic Park",
    year: "1993",
    poster: "https://image.tmdb.org/t/p/w500/b1xCNnyrPebIc7EWNZIa6jhb1Ww.jpg",
    rating: "7.9",
    overview:
      "Paleontólogos visitam uma ilha habitada por dinossauros criados a partir de DNA pré-histórico.",
  },
  {
    id: 18,
    title: "Star Wars: O Império Contra-Ataca",
    year: "1980",
    poster: "https://image.tmdb.org/t/p/w500/2l05cFWJacyIsTpsqSgH0wQXe4V.jpg",
    rating: "8.4",
    overview:
      "As forças imperais comandadas por Darth Vader lançam um ataque contra os membros da resistência.",
  },
  {
    id: 19,
    title: "Clube da Luta",
    year: "1999",
    poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    rating: "8.4",
    overview:
      "Um funcionário de escritório insone e um vendedor de sabão formam um clube de luta underground.",
  },
  {
    id: 20,
    title: "O Senhor dos Anéis: O Retorno do Rei",
    year: "2003",
    poster: "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg",
    rating: "8.5",
    overview:
      "O confronto final entre as forças do bem e do mal que lutam pelo controle da Terra Média.",
  },
];

// ========================================
// COMPONENTE MOVIEITEM
// ========================================
const MovieItem = ({ movie, onPress }) => {
  const { title, year, poster, rating } = movie;
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <TouchableOpacity
      style={styles.movieContainer}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.card}>
        <View style={styles.posterContainer}>
          {!imageError && poster ? (
            <>
              {imageLoading && (
                <View style={styles.imageLoadingContainer}>
                  <ActivityIndicator size="large" color="#1a1a2e" />
                </View>
              )}
              <Image
                source={{ uri: poster }}
                style={styles.poster}
                resizeMode="cover"
                onLoadStart={() => setImageLoading(true)}
                onLoadEnd={() => setImageLoading(false)}
                onError={() => {
                  setImageLoading(false);
                  setImageError(true);
                }}
              />
              <View style={styles.posterOverlay} />
            </>
          ) : (
            <View style={styles.placeholderPoster}>
              <Text style={styles.placeholderText}>🎬</Text>
              <Text style={styles.placeholderLabel}>Sem Imagem</Text>
            </View>
          )}

          {rating !== "N/A" && !imageError && (
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingBadgeText}>⭐ {rating}</Text>
            </View>
          )}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          <View style={styles.yearContainer}>
            <View style={styles.yearBadge}>
              <Text style={styles.yearText}>📅 {year}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// ========================================
// HOOK USEMOVIE
// ========================================
const useMovie = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const ITEMS_PER_PAGE = 10;

  const fetchMovies = useCallback(
    (pageNumber, query, isLoadingMore = false) => {
      try {
        if (isLoadingMore) {
          setLoadingMore(true);
        } else {
          setLoading(true);
        }
        setError(null);

        let filteredMovies = moviesData;
        if (query) {
          filteredMovies = moviesData.filter((movie) =>
            movie.title.toLowerCase().includes(query.toLowerCase()),
          );
        }

        const startIndex = (pageNumber - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const paginatedMovies = filteredMovies.slice(startIndex, endIndex);

        const totalPages = Math.ceil(filteredMovies.length / ITEMS_PER_PAGE);
        setHasMore(pageNumber < totalPages);

        if (isLoadingMore) {
          setData((prevData) => [...prevData, ...paginatedMovies]);
        } else {
          setData(paginatedMovies);
        }

        setLoading(false);
        setLoadingMore(false);

        console.log(
          `✅ Página ${pageNumber}/${totalPages} - ${paginatedMovies.length} filmes - hasMore: ${pageNumber < totalPages}`,
        );
      } catch (err) {
        setError("Erro ao carregar filmes");
        setLoading(false);
        setLoadingMore(false);
        console.error("❌ Erro:", err);
      }
    },
    [],
  );

  useEffect(() => {
    setPage(1);
    setData([]);
    fetchMovies(1, searchQuery, false);
  }, [searchQuery, fetchMovies]);

  const loadMore = useCallback(() => {
    console.log(
      `🔄 loadMore chamado - loadingMore: ${loadingMore}, loading: ${loading}, hasMore: ${hasMore}, page: ${page}`,
    );
    if (!loadingMore && !loading && hasMore) {
      const nextPage = page + 1;
      console.log(`📄 Carregando página ${nextPage}...`);
      setPage(nextPage);
      fetchMovies(nextPage, searchQuery, true);
    } else {
      console.log("⛔ loadMore bloqueado");
    }
  }, [loadingMore, loading, hasMore, page, searchQuery, fetchMovies]);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const refresh = useCallback(() => {
    setPage(1);
    setData([]);
    fetchMovies(1, searchQuery, false);
  }, [searchQuery, fetchMovies]);

  return {
    data,
    loading,
    error,
    page,
    searchQuery,
    hasMore,
    loadingMore,
    handleSearch,
    loadMore,
    refresh,
  };
};

// ========================================
// COMPONENTE APP PRINCIPAL
// ========================================
export default function App() {
  const [searchText, setSearchText] = useState("");
  let timeoutRef = null;

  const {
    data,
    loading,
    error,
    searchQuery,
    hasMore,
    loadingMore,
    handleSearch,
    loadMore,
    refresh,
  } = useMovie();

  const handleSearchChange = (text) => {
    setSearchText(text);
    if (timeoutRef) {
      clearTimeout(timeoutRef);
    }
    timeoutRef = setTimeout(() => {
      handleSearch(text);
    }, 500);
  };

  const renderItem = ({ item }) => (
    <MovieItem
      movie={item}
      onPress={() =>
        Alert.alert(
          item.title,
          `Ano: ${item.year}\nAvaliação: ${item.rating}\n\n${item.overview || "Sem descrição disponível."}`,
          [{ text: "OK" }],
        )
      }
    />
  );

  const renderFooter = () => {
    console.log(
      `📋 Footer: hasMore=${hasMore}, loadingMore=${loadingMore}, data.length=${data.length}`,
    );

    return (
      <View>
        {/* Indicador de scroll */}
        {hasMore && data.length >= 10 && !loadingMore && (
          <View style={styles.scrollIndicator}>
            <Text style={styles.scrollIndicatorText}>
              ⬇️ Role para baixo ⬇️
            </Text>
          </View>
        )}

        {/* Botão SEMPRE visível quando houver mais filmes */}
        {hasMore && data.length >= 10 && !loadingMore && (
          <TouchableOpacity
            style={styles.loadMoreButton}
            onPress={() => {
              console.log("🔘 Botão Carregar Mais pressionado");
              loadMore();
            }}
          >
            <Text style={styles.loadMoreText}>
              📥 Carregar Mais Filmes ({data.length}/20)
            </Text>
          </TouchableOpacity>
        )}

        {/* Loading spinner */}
        {loadingMore && (
          <View style={styles.footerLoader}>
            <ActivityIndicator size="large" color="#2196F3" />
            <Text style={styles.footerText}>Carregando mais filmes...</Text>
          </View>
        )}

        {/* Contador de filmes */}
        {data.length > 0 && (
          <View style={styles.counterContainer}>
            <Text style={styles.counterIcon}>📊</Text>
            <Text style={styles.counterText}>
              {data.length} filme{data.length !== 1 ? "s" : ""} disponíve
              {data.length !== 1 ? "is" : "l"}
            </Text>
            {hasMore && (
              <Text style={styles.counterHint}>
                {" "}
                • Toque no botão acima para carregar mais
              </Text>
            )}
          </View>
        )}
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          {searchQuery
            ? `Nenhum filme encontrado para "${searchQuery}"`
            : "Nenhum filme disponível"}
        </Text>
      </View>
    );
  };

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerIcon}>🎬</Text>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Catálogo de Filmes</Text>
              <Text style={styles.headerSubtitle}>
                Descubra obras incríveis
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>🎬</Text>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Catálogo de Filmes</Text>
            <Text style={styles.headerSubtitle}>Descubra obras incríveis</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar filmes..."
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={handleSearchChange}
            returnKeyType="search"
          />
          {searchText.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => {
                setSearchText("");
                handleSearch("");
              }}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {searchQuery && (
        <View style={styles.searchInfoContainer}>
          <Text style={styles.searchInfoIcon}>🎯</Text>
          <Text style={styles.searchInfoText}>
            Resultados para:{" "}
            <Text style={styles.searchInfoQuery}>"{searchQuery}"</Text>
          </Text>
        </View>
      )}

      <View style={styles.listContainer}>
        {loading && data.length === 0 ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#1a1a2e" />
            <Text style={styles.loadingText}>Carregando filmes...</Text>
          </View>
        ) : (
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContent}
            ListFooterComponent={renderFooter}
            ListEmptyComponent={renderEmpty}
            onEndReached={loadMore}
            onEndReachedThreshold={0.2}
            showsVerticalScrollIndicator={true}
            persistentScrollbar={true}
            nestedScrollEnabled={true}
            removeClippedSubviews={false}
            scrollEventThrottle={16}
            maxToRenderPerBatch={10}
            windowSize={10}
            refreshControl={
              <RefreshControl
                refreshing={false}
                onRefresh={refresh}
                colors={["#1a1a2e"]}
                tintColor="#1a1a2e"
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

// ========================================
// ESTILOS
// ========================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#1a1a2e",
    paddingVertical: 20,
    paddingHorizontal: 20,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    fontSize: 40,
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#b8b8b8",
    marginTop: 2,
  },
  searchContainer: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 52,
    fontSize: 16,
    color: "#333",
  },
  clearButton: {
    padding: 8,
  },
  clearButtonText: {
    fontSize: 18,
    color: "#999",
    fontWeight: "600",
  },
  searchInfoContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#e8f4fd",
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#2196F3",
  },
  searchInfoIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInfoText: {
    fontSize: 14,
    color: "#1565C0",
    fontWeight: "500",
  },
  searchInfoQuery: {
    fontWeight: "700",
    color: "#0D47A1",
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
    marginTop: 8,
  },
  footerText: {
    marginTop: 12,
    fontSize: 14,
    color: "#999",
    fontWeight: "500",
  },
  loadMoreButton: {
    backgroundColor: "#2196F3",
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
    alignItems: "center",
    elevation: 8,
    shadowColor: "#2196F3",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  loadMoreText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  scrollIndicator: {
    backgroundColor: "#FFF3CD",
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#FFC107",
    alignItems: "center",
  },
  scrollIndicatorText: {
    color: "#856404",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
    lineHeight: 24,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
    backgroundColor: "#f8f9fa",
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 18,
    color: "#d32f2f",
    marginBottom: 16,
    textAlign: "center",
    fontWeight: "600",
  },
  counterContainer: {
    flexDirection: "row",
    backgroundColor: "#1a1a2e",
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  counterIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  counterText: {
    fontSize: 13,
    color: "#fff",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  counterHint: {
    fontSize: 11,
    color: "#b8b8b8",
    fontStyle: "italic",
  },
  // Estilos do MovieItem
  movieContainer: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  posterContainer: {
    width: 120,
    height: 180,
    position: "relative",
    backgroundColor: "#f0f0f0",
  },
  imageLoadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    zIndex: 1,
  },
  poster: {
    width: "100%",
    height: "100%",
  },
  posterOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
  },
  placeholderPoster: {
    width: "100%",
    height: "100%",
    backgroundColor: "#1a1a2e",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 50,
    marginBottom: 8,
  },
  placeholderLabel: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
    opacity: 0.8,
  },
  ratingBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255, 215, 0, 0.95)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  ratingBadgeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  infoContainer: {
    flex: 1,
    padding: 16,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
    lineHeight: 24,
  },
  yearContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  yearBadge: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  yearText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
  },
});
