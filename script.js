let books = [
   { id: 1, title: 'JavaScript boshlang’ich', pages: 1000, genre: 'programming', rating: 4.5},
    { id: 2, title: 'Uzuklar hukmdori', pages: 1200, genre: 'fantasy', rating: 4.9 },
    { id: 3, title: 'CSS chuqur o‘rganish', pages: 700, genre: 'programming', rating: 4.3 },
    { id: 4, title: 'Garri Potter', pages: 800, genre: 'fantasy', rating: 4.8 },
    { id: 5, title: 'JavaScript algoritmlari', pages: 600, genre: 'programming', rating: 4.7 }
]

let fil = books.filter(book => book.genre === 'programming');
fil.sort((a, b) => a.pages - b.pages);
let all = fil.map(book => ({
    id: `Id - ${book.id}`,
    info: `Kitob ${book.title} ${book.pages} sahifa va reytingi ${book.rating}`
}));

console.log(all);

