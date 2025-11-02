// AI Survey and Recommendation Data
// Optimized dataset with minimal data for better performance

export interface SurveyMovie {
  year: number
  poster?: string
}

export const surveyMovies: Record<string, SurveyMovie> = {
  // Survey movies - only essential data (title, year, poster)
  "Oppenheimer": { year: 2023, poster: "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_.jpg" },
  "Barbie": { year: 2023, poster: "https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk0NS00MTQ1LWJmODgtMzY3NGRkNzc1ODZjXkEyXkFqcGdeQXVyNjIwMDkzOTI@._V1_.jpg" },
  "Dune: Part Two": { year: 2024, poster: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjctODMzZi00MjY2LWI5NGEtZjU5Nzk0MGNiYmQzXkEyXkFqcGdeQXVyMTA3MDk2NDg2._V1_.jpg" },
  "Poor Things": { year: 2023, poster: "https://m.media-amazon.com/images/M/MV5BNGI4NTQ2OTAtZWI1MS00ZWIxLTk1MTQtMzNkNDJiYzM3NmVkXkEyXkFqcGdeQXVyMTA3MDk2NDg2._V1_.jpg" },
  "Killers of the Flower Moon": { year: 2023, poster: "https://m.media-amazon.com/images/M/MV5BM2QzM2JiNTMtYjU4Ny00MDZkLTk3MmUtYTRjMzVkZGJlNmYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg" },
  "Mad Max: Fury Road": { year: 2015, poster: "https://m.media-amazon.com/images/M/MV5BN2EwM2I5OWMtMGQyMi00Zjg1LWJkNTctZTdjYTI4YWZjMjNkXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
  "John Wick": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_.jpg" },
  "The Dark Knight": { year: 2008, poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg" },
  "Avengers: Endgame": { year: 2019, poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_.jpg" },
  "Inception": { year: 2010, poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg" },
  "The Matrix": { year: 1999, poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg" },
  "Gladiator": { year: 2000, poster: "https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg" },
  "Kill Bill": { year: 2003, poster: "https://m.media-amazon.com/images/M/MV5BNzM3NDFhYTAtYmU5Mi00NGRmLWFkZGEtNjdkODkxMjBkMjRjXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg" },
  "Logan": { year: 2017, poster: "https://m.media-amazon.com/images/M/MV5BYzc5MTU4NWMtMzg1MC00YTJmLWEyYzAtYzhjNzU0MzJhZGQzXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg" },
  "Wonder Woman": { year: 2017, poster: "https://m.media-amazon.com/images/M/MV5BMTYzODQzYjQtNTczNC00MzZhLTg1ZWYtZDUxYmQ3ZTY4NzA1XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_.jpg" },
  "The Grand Budapest Hotel": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMzM5NjUxOTEyMl5BMl5BanBnXkFtZTgwNjEyMDM0MDE@._V1_.jpg" },
  "Parasite": { year: 2019, poster: "https://m.media-amazon.com/images/M/MV5BYWZjMjZkZGUtZWFkNy00NzI3LTk5YzAtYjg4YmNjMjNhNTAzXkEyXkFqcGdeQXVyODIyOTEyMzY@._V1_.jpg" },
  "Everything Everywhere All at Once": { year: 2022, poster: "https://m.media-amazon.com/images/M/MV5BYTdiOTIyZTQtNmQ1OS00NjZlLWFmNTgtNTE5NjA3ZTIzNWM3XkEyXkFqcGdeQXVyMTAzMDM4MjM0._V1_.jpg" },
  "The Holdovers": { year: 2023, poster: "https://m.media-amazon.com/images/M/MV5BNDc3MWM3NzctZjZhMi00MmE2LWI2NzctNDk5M2IyYjNmMmJjXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg" },
  "Jojo Rabbit": { year: 2019, poster: "https://m.media-amazon.com/images/M/MV5BZjU0Yzk2MzEtMjAzYy00MzY0LTg4YmItM2RkNzdkY2ZhNDMyXkEyXkFqcGdeQXVyNDg4NjY5OTQ@._V1_.jpg" },
  "Booksmart": { year: 2019, poster: "https://m.media-amazon.com/images/M/MV5BMjEzMjcxNTM5NV5BMl5BanBnXkFtZTgwOTUwMjI3NjM@._V1_.jpg" },
  "Lady Bird": { year: 2017, poster: "https://m.media-amazon.com/images/M/MV5BODhkZGE0NDQtZDc0Zi00YmQ4LWJiNmUtYTY1OGM1ODRmNGVkXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
  "Hereditary": { year: 2018, poster: "https://m.media-amazon.com/images/M/MV5BOTU5MDg3OGItZWQ1Ny00ZGVmLTg2YTUtMzBkYzQ1YWIwZjlhXkEyXkFqcGdeQXVyNTAzNzgwNTg@._V1_.jpg" },
  "Get Out": { year: 2017, poster: "https://m.media-amazon.com/images/M/MV5BMjUxMDQwNjcyNl5BMl5BanBnXkFtZTgwNzcwMzc0MTI@._V1_.jpg" },
  "The Conjuring": { year: 2013, poster: "https://m.media-amazon.com/images/M/MV5BMTM3NjA1NDMyMV5BMl5BanBnXkFtZTcwMDM1NTg0OQ@@._V1_.jpg" },
  "Midsommar": { year: 2019, poster: "https://m.media-amazon.com/images/M/MV5BMzQxNzQzOTQwM15BMl5BanBnXkFtZTgwMDQ2OTE4MjM@._V1_.jpg" },
  "Us": { year: 2019, poster: "https://m.media-amazon.com/images/M/MV5BZTliNWJhM2YtNDc1MC00YTk3LWE4Me00NjNkZWQ3ZmY2NmE0XkEyXkFqcGdeQXVyMzY0MTE3NzU@._V1_.jpg" },
  "The Babadook": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMTk0NzMzODc2NF5BMl5BanBnXkFtZTgwOTYzNTM1MzE@._V1_.jpg" },
  "It Follows": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMmU0MjBlYzYtZWY0MC00MjliLWI3ZmUtMzhlZDVjMWVmYWY4XkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg" },
  "Talk to Me": { year: 2022, poster: "https://m.media-amazon.com/images/M/MV5BMmM1ODQyNzQtZjEzNi00MzhiLWFkZmYtNTZlNzk3ZjhhODZiXkEyXkFqcGdeQXVyMTM2MzY2NDg1._V1_.jpg" },
  "The Menu": { year: 2022, poster: "https://m.media-amazon.com/images/M/MV5BMzdjNjI5MmYtODhiNS00NTQ1LWEzNzctNDRiMjcwZjk0MjkyXkEyXkFqcGdeQXVyMTAyMjQ3NzQ1._V1_.jpg" },
  "Interstellar": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
  "The Martian": { year: 2015, poster: "https://m.media-amazon.com/images/M/MV5BMTc2MTQ3MDA1Nl5BMl5BanBnXkFtZTgwODA3OTI4NjE@._V1_.jpg" },
  "Arrival": { year: 2016, poster: "https://m.media-amazon.com/images/M/MV5BMTExMzU0ODcxNDheQTJeQWpwZ15BbWU4MDk0MDA4MzI@._V1_.jpg" },
  "Ex Machina": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMTUxNzc0OTIxMV5BMl5BanBnXkFtZTgwNDI3NzU2NDE@._V1_.jpg" },
  "Her": { year: 2013, poster: "https://m.media-amazon.com/images/M/MV5BMjA1Nzk0OTM2OF5BMl5BanBnXkFtZTgwNjU2NjEwMDE@._V1_.jpg" },
  "Gravity": { year: 2013, poster: "https://m.media-amazon.com/images/M/MV5BNjE5MzYwMzYxMF5BMl5BanBnXkFtZTcwOTk4MTk0OQ@@._V1_.jpg" },
  "Edge of Tomorrow": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMTc5OTk4MTM3M15BMl5BanBnXkFtZTgwODcxNjg3MDE@._V1_.jpg" },
  "In Time": { year: 2011, poster: "https://m.media-amazon.com/images/M/MV5BMjA3NzI1ODc1MV5BMl5BanBnXkFtZTcwMzI5NjQzNg@@._V1_.jpg" },
  "Source Code": { year: 2011, poster: "https://m.media-amazon.com/images/M/MV5BMTY3MzM1OTgyOF5BMl5BanBnXkFtZTcwMzc3NjI5Ng@@._V1_.jpg" },
  "La La Land": { year: 2016, poster: "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_.jpg" },
  "Eternal Sunshine": { year: 2004, poster: "https://m.media-amazon.com/images/M/MV5BMTY4NzcwODg3Nl5BMl5BanBnXkFtZTcwNTEwOTMyMw@@._V1_.jpg" },
  "Before Sunrise": { year: 1995, poster: "https://m.media-amazon.com/images/M/MV5BZDdiZTAwYzAtMDI3Ni00OTRjLTkzN2YtNDY5NWY5NjVjNTIyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg" },
  "Amélie": { year: 2001, poster: "https://m.media-amazon.com/images/M/MV5BNDg4NjQ1ODcxNl5BMl5BanBnXkFtZTYwNjc2MzU3._V1_.jpg" },
  "Love Actually": { year: 2003, poster: "https://m.media-amazon.com/images/M/MV5BMTY4NjQ5NDc0Nl5BMl5BanBnXkFtZTYwNjk5NDM3._V1_.jpg" },
  "Crazy Rich Asians": { year: 2018, poster: "https://m.media-amazon.com/images/M/MV5BMTYxNDYxNjI1NV5BMl5BanBnXkFtZTgwNTQ0ODQyNzM@._V1_.jpg" },
  "The Big Sick": { year: 2017, poster: "https://m.media-amazon.com/images/M/MV5BZWM4UTZhMjMtOGQ0Mi00MmE0LWExMzEtNGQ3OWU1NmY0YzNkXkEyXkFqcGdeQXVyNDIyNjA2MTk@._V1_.jpg" },
  "Palm Springs": { year: 2020, poster: "https://m.media-amazon.com/images/M/MV5BZDkzMTQ1YTMtMWY4Ny00MzExLTkzYzEtNzZhOTczNzA0NmQ1XkEyXkFqcGdeQXVyODY3ODQ3MDg@._V1_.jpg" },
  "Groundhog Day": { year: 1993, poster: "https://m.media-amazon.com/images/M/MV5BZWIxNzM5YzQtY2FmMS00Yjc3LWI1ZjUtNGVjMjMzZTI1ZTE4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg" },
  "When Harry Met Sally": { year: 1989, poster: "https://m.media-amazon.com/images/M/MV5BMjE0ODEwNzM5Nl5BMl5BanBnXkFtZTcwNjI4MzEwMw@@._V1_.jpg" },
  "The Revenant": { year: 2015, poster: "https://m.media-amazon.com/images/M/MV5BMjU4NDExNDM1NF5BMl5BanBnXkFtZTgwMDIyMTgxNzE@._V1_.jpg" },
  "Life of Pi": { year: 2012, poster: "https://m.media-amazon.com/images/M/MV5BNTg2OTY2ODg5OF5BMl5BanBnXkFtZTcwODM5MTYxOA@@._V1_.jpg" },
  "Into the Wild": { year: 2007, poster: "https://m.media-amazon.com/images/M/MV5BMTAwNDEyODU1MjheQTJeQWpwZ15BbWU2MDU2OTA3Nw@@._V1_.jpg" },
  "127 Hours": { year: 2010, poster: "https://m.media-amazon.com/images/M/MV5BMTc2MTQ3MDA1Nl5BMl5BanBnXkFtZTcwMDE4MjMzMw@@._V1_.jpg" },
  "The Impossible": { year: 2012, poster: "https://m.media-amazon.com/images/M/MV5BMjI4MTYzNTY3Nl5BMl5BanBnXkFtZTcwMzY1NDU3OA@@._V1_.jpg" },
  "Everest": { year: 2015, poster: "https://m.media-amazon.com/images/M/MV5BMTM3NjUyOTQ1MV5BMl5BanBnXkFtZTgwMjk4MTI1MzE@._V1_.jpg" },
  "Captain Phillips": { year: 2013, poster: "https://m.media-amazon.com/images/M/MV5BODhiZWRhMjctNDUyMS00NmUwLTgwYmItMjJhOWNkZWQ3ZTQxXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
  "Argo": { year: 2012, poster: "https://m.media-amazon.com/images/M/MV5BNzljNjY3MDYtYzc0Ni00YjU0LTkyNTEtOTM1OTMzNDZkYWYxXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
  "Moneyball": { year: 2011, poster: "https://m.media-amazon.com/images/M/MV5BMjAxOTU3Mzc1M15BMl5BanBnXkFtZTcwMzk1ODUzNg@@._V1_.jpg" },
  "Spider-Man: Into the Spider-Verse": { year: 2018, poster: "https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_.jpg" },
  "Your Name": { year: 2016, poster: "https://m.media-amazon.com/images/M/MV5BODRmZDVmNzUtZDA4ZC00NjhkLWI2M2UtN2M0ZDIzNDcxYThjL2ltYWdlXkEyXkFqcGdeQXVyNTk0MzMzODA@._V1_.jpg" },
  "Howl\"s Moving Castle": { year: 2004, poster: "https://m.media-amazon.com/images/M/MV5BNmM4YTFmMmItMGE3Yy00MmRkLTlmZGEtMzZlOTQzYjk3MzA2XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
  "The Mitchells vs. the Machines": { year: 2021, poster: "https://m.media-amazon.com/images/M/MV5BMjdkZjIxJ2M0Mi00Y2I3LWE0NWMtODQ0ZDIxNTdmN2JkXkEyXkFqcGdeQXVyMTAyMjQ3NzQ1._V1_.jpg" },
  "Nimona": { year: 2023, poster: "https://m.media-amazon.com/images/M/MV5BOTNmZGQ1YjMtZWI3NS00ODVjLTgyNmYtOGZiN2I2MzVjN2ZkXkEyXkFqcGdeQXVyMTAyMjQ3NzQ1._V1_.jpg" },
  "Elemental": { year: 2023, poster: "https://m.media-amazon.com/images/M/MV5BZjYxYWVjMDMtZGRjZS00ZDE4LTk0OWUtYmRhOWI2NmQ4ZDBmXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_.jpg" },
  "ParaNorman": { year: 2012, poster: "https://m.media-amazon.com/images/M/MV5BMzk0MDY5ODQtMTMzZC00ODQ2LTkyNTMtYTNjY2JmMjBkNzA3XkEyXkFqcGdeQXVyMTA0MTM5NjI2._V1_.jpg" },
  "Coraline": { year: 2009, poster: "https://m.media-amazon.com/images/M/MV5BMzY2OTg0NTkzMl5BMl5BanBnXkFtZTcwNTk3NTQzMw@@._V1_.jpg" },
  "The Lego Movie": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMTg4MDk1ODExN15BMl5BanBnXkFtZTgwNzIyNjg3MDE@._V1_.jpg" },
  "Big Hero 6": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMDliOTIzNmUtOTllOC00NDU3LWFiN2EtZGM3MGEzNzVkOGNiXkEyXkFqcGdeQXVyNTM3NzExMDQ@._V1_.jpg" },
  "Dunkirk": { year: 2017, poster: "https://m.media-amazon.com/images/M/MV5BN2YyZjQ0NTEtNzU5MS00NGZkLTg0MTEtYzJmMWY3MWRhZjM2XkEyXkFqcGdeQXVyMDA4NzMyOA@@._V1_.jpg" },
  "1917": { year: 2019, poster: "https://m.media-amazon.com/images/M/MV5BOTdmNTFjNDEtNzg0My00ZjkxLTg1ZDAtZTdkMDc2ZmFiNWQ1XkEyXkFqcGdeQXVyNTAzNzgwNTg@._V1_.jpg" },
  "The Imitation Game": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BNDkwNTEyMzkzNl5BMl5BanBnXkFtZTgwNTAwNzk3MjE@._V1_.jpg" },
  "Hidden Figures": { year: 2016, poster: "https://m.media-amazon.com/images/M/MV5BMzg2Mzg4YmUtNDdkNy00NWY1LWE3NmEtZWMwNGNlMzE5YzU3XkEyXkFqcGdeQXVyMjA5MTIzMjQ@._V1_.jpg" },
  "The Social Network": { year: 2010, poster: "https://m.media-amazon.com/images/M/MV5BOGUyZDUxZjEtMmIzMC00MzlmLTg4MGItZWJmMzBhZjE0Mjc1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
  "Steve Jobs": { year: 2015, poster: "https://m.media-amazon.com/images/M/MV5BMjE0NTA2MTEwOV5BMl5BanBnXkFtZTgwNzU0MzQwNzE@._V1_.jpg" },
  "The Founder": { year: 2016, poster: "https://m.media-amazon.com/images/M/MV5BMzExNDg0MDk1NF5BMl5BanBnXkFtZTgwNzE1Mjg0MDI@._V1_.jpg" },
  "Knives Out": { year: 2019, poster: "https://m.media-amazon.com/images/M/MV5BMGUwZjliMTAtNzAxZi00MWNiLWE2NzgtZGUxMGQxZjhhNDRiXkEyXkFqcGdeQXVyNjM1MzI3OTA@._V1_.jpg" },
  "Gone Girl": { year: 2014, poster: "https://m.media-amazon.com/images/M/MV5BMTk0MDQ3MzAzOV5BMl5BanBnXkFtZTgwNzU1NzE3MjE@._V1_.jpg" },
  "Prisoners": { year: 2013, poster: "https://m.media-amazon.com/images/M/MV5BMTg0NTIzMjQ1NV5BMl5BanBnXkFtZTcwNDc3MzM5OQ@@._V1_.jpg" },
  "The Girl with the Dragon Tattoo": { year: 2011, poster: "https://m.media-amazon.com/images/M/MV5BMTczNDk4NTQ0OV5BMl5BanBnXkFtZTcwNDAxMDgxNw@@._V1_.jpg" },
  "Shutter Island": { year: 2010, poster: "https://m.media-amazon.com/images/M/MV5BYzhiNDkyNzktNTZmYS00ZTBkLTk2ZDAtNGRmMDJmYzUxMzM1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
  "The Prestige": { year: 2006, poster: "https://m.media-amazon.com/images/M/MV5BMjA4NDI0MTIxNF5BMl5BanBnXkFtZTYwNTM0MzY2._V1_.jpg" },
  "Memento": { year: 2000, poster: "https://m.media-amazon.com/images/M/MV5BZTcyNjk1MjgtOWI3Mi00YzQwLWI5MTktMzY4ZmI2NDAyNzYzXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg" },
  "The Usual Suspects": { year: 1995, poster: "https://m.media-amazon.com/images/M/MV5BYTViNjMyNmUtNDFkNC00ZDRlLThmMDQtZDU2YWE3MWEwNThlL2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg" },
  "Fight Club": { year: 1999, poster: "https://m.media-amazon.com/images/M/MV5BMmEzNTkxYjQtZTc0MC00YTVjLTg5ZTEtZWMwOWVlYzY0NWIwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg" },
  "Se7en": { year: 1995, poster: "https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMi00OTk4LTg3NWUtNmVhMWFmNGQ2NzgxXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg" }
}

// Genre-based movie pool for AI recommendations
// Popular and well-known movies, about 12 per genre
export const genreMoviePool: Record<string, string[]> = {
  "Acción": [
    "Mad Max: Fury Road", "John Wick", "The Dark Knight", "Avengers: Endgame",
    "Inception", "The Matrix", "Gladiator", "Kill Bill", "Logan", "Wonder Woman",
    "Die Hard", "Terminator 2", "The Avengers", "Iron Man", "Captain America: Civil War",
    "Guardians of the Galaxy", "Black Panther", "Spider-Man: Homecoming", "Thor: Ragnarok", "Ant-Man",
    "Aquaman", "Justice League", "Batman v Superman", "Suicide Squad", "Deadpool", "Deadpool 2"
  ],
  "Comedia": [
    "The Hangover", "Superbad", "Pineapple Express", "This Is the End", "Neighbors",
    "Game Night", "Tag", "What We Do in the Shadows", "Free Guy", "The Mitchells vs. the Machines",
    "The Grand Budapest Hotel", "Jojo Rabbit", "Knives Out", "Booksmart", "Lady Bird",
    "The Favourite", "Marriage Story", "Once Upon a Time in Hollywood", "Joker", "Birdman",
    "The Suicide Squad", "Red Notice", "The Lost City", "Bullet Train", "Violent Night", "Cocaine Bear"
  ],
  "Crimen": [
    "The Godfather", "Pulp Fiction", "Goodfellas", "The Departed", "Casino",
    "Scarface", "Taxi Driver", "The Silence of the Lambs", "American Psycho", "Reservoir Dogs",
    "Fargo", "No Country for Old Men", "There Will Be Blood", "Nightcrawler", "Hell or High Water",
    "Wind River", "The Wolf of Wall Street", "Uncut Gems", "Prisoners", "The Girl with the Dragon Tattoo",
    "Shutter Island", "The Prestige", "Memento", "The Usual Suspects", "Fight Club", "Se7en"
  ],
  "Drama": [
    "The Shawshank Redemption", "Forrest Gump", "The Godfather", "Schindler\"s List",
    "The Green Mile", "Rain Man", "Good Will Hunting", "The King\"s Speech", "Argo", "Spotlight",
    "Hidden Figures", "The Social Network", "Steve Jobs", "The Founder", "Moneyball",
    "The Imitation Game", "Dunkirk", "1917", "Captain Phillips", "The Impossible",
    "The Revenant", "Life of Pi", "Into the Wild", "127 Hours", "Everest", "The Help"
  ],
  "Terror": [
    "Hereditary", "Get Out", "The Conjuring", "Midsommar", "Us", "The Babadook",
    "It Follows", "Evil Dead Rise", "Talk to Me", "The Menu", "A Quiet Place", "The Witch",
    "It", "Sinister", "Annabelle", "The Nun", "Halloween", "Scream", "The Texas Chain Saw Massacre",
    "Psycho", "Rosemary\"s Baby", "The Exorcist", "The Shining", "Poltergeist", "Child\"s Play"
  ],
  "Misterio": [
    "Knives Out", "Gone Girl", "Prisoners", "The Girl with the Dragon Tattoo",
    "Shutter Island", "The Prestige", "Memento", "The Usual Suspects", "Fight Club", "Se7en",
    "Zodiac", "The Curious Case of Benjamin Button", "The Illusionist", "The Game", "Following",
    "Donnie Darko", "Mulholland Drive", "Lost Highway", "The Thirteenth Floor", "eXistenZ"
  ],
  "Romance": [
    "La La Land", "Eternal Sunshine", "Before Sunrise", "Amélie", "Love Actually",
    "Crazy Rich Asians", "The Big Sick", "Palm Springs", "Groundhog Day", "When Harry Met Sally",
    "Silver Linings Playbook", "The Spectacular Now", "Moonrise Kingdom", "Submarine", "Scott Pilgrim vs. the World",
    "About Time", "The Time Traveler\"s Wife", "P.S. I Love You", "Love & Other Drugs", "Crazy, Stupid, Love"
  ],
  "Suspenso": [
    "Parasite", "Everything Everywhere All at Once", "The Handmaiden", "Burning",
    "Memories of Murder", "A Frozen Flower", "Portrait of a Beauty", "Untold Scandal",
    "The Concubine", "Obsessed", "Scarlet Innocence", "The Servant",
    "The Housemaid", "A Frozen Flower", "Untold Scandal", "The Concubine",
    "Obsessed", "Scarlet Innocence", "The Servant", "The Housemaid"
  ],
  "Ciencia Ficción": [
    "Dune: Part Two", "Interstellar", "The Martian", "Arrival", "Ex Machina",
    "Her", "Gravity", "Edge of Tomorrow", "In Time", "Source Code", "Blade Runner 2049",
    "The Shape of Water", "Annihilation", "Under the Skin", "Snowpiercer", "Cloud Atlas",
    "Inception", "The Prestige", "Shutter Island", "Black Swan"
  ]
}