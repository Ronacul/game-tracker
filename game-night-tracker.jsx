const SEED_PLAYERS=["Alistair", "Andre", "Andy", "Dennis", "Gavin", "Ian", "Johnny", "Lucanor", "Mark", "Martin", "Miguel", "Paul", "Rod"];
const SEED_GAMES=["7 Wonders", "Axis and Allies", "Backgammon", "Boxcars Ireland", "Boxcars UK", "Carcassonne", "Catan: Star Trek", "Colt Express", "Exploding Kittens", "Heat", "Jaipur", "Jamb", "Kings of Tokyo", "Liars Dice", "Monopoly", "Munchkin", "Pandemic", "Qwirkle", "Rail Baron", "Rails and Sails", "Risk", "Roll For It", "Scrabble", "Shogun", "Smashup", "TTR Europe", "TTR India", "TTR Italy", "TTR Pennsylvania", "TTR Swiss", "TTR UK", "Ticket to Ride", "Trouble", "Tsuro", "Zombie Dice", "Iron Meridian Europe", "Iron Meridian World 1938", "Iron Meridian World 1913"];
const SEED=[["2015-03-04",16,[3,5,6,7],[7,3,5,6]],["2015-03-04",33,[7],[7,3,5,6]],["2015-03-04",33,[5],[5]],["2015-03-05",17,[6],[6]],["2015-03-05",16,[3,5,9,7],[7,3,5,8,9,6]],["2015-03-07",23,[7],[7,3,8,6]],["2015-03-07",17,[7],[7,3,5,8,6]],["2015-03-08",12,[5],[7,3,5,6]],["2015-03-08",12,[6],[7,3,5,6]],["2015-03-08",17,[5,6,3],[7,3,5,8,6]],["2015-03-08",12,[7],[7,3,5,8]],["2015-03-08",12,[3],[7,3,5,8]],["2015-03-08",12,[7],[7,3,5]],["2015-03-15",23,[3],[7,3,5,8]],["2015-03-15",17,[7],[7,3,5,6]],["2015-03-20",33,[6],[7,3,5,8,9,6]],["2015-03-20",33,[8],[8]],["2015-03-20",14,[3,9],[7,3,5,8,6,9]],["2015-03-20",33,[5],[5]],["2015-03-28",16,["L"],[7,3,5,8,9,4,6]],["2015-03-28",33,[3,6,7],[7,3,5,8,9,4,6]],["2015-03-28",33,[8],[7,3,5,8,9,4,6]],["2015-03-28",33,[3],[7,3,5]],["2015-04-03",20,[3],[3]],["2015-04-20",16,["L"],[7,3,5,8,9]],["2015-04-20",20,[5],[5]],["2015-04-25",16,[6,5,3,7],[7,3,5,9,6]],["2015-04-25",13,[6],[6]],["2015-04-25",17,[3],[3]],["2015-04-25",17,[3],[7,3,5,9,6]],["2015-05-15",20,[3],[3]],["2015-05-15",16,[5,3,7],[5,3,7]],["2015-05-22",16,["L"],[]],["2015-05-22",16,[6,7,3],[3,5,8,6,7]],["2015-05-22",23,[3],[7,3,5,8,9]],["2015-05-23",20,[8],[7,3,5,8,6]],["2015-05-29",23,[8],[7,5,9,8]],["2015-06-13",24,[9],[3,4,6,9]],["2015-06-20",20,[3],[7,3,5,6]],["2015-06-27",20,[7],[7,3,5,6]],["2015-07-01",24,[7],[7,3,5]],["2015-07-01",11,[3],[7,3,8,9]],["2015-07-08",24,[7],[7,3,8]],["2015-07-08",12,[3],[7,3,8]],["2015-07-08",12,[8],[7,3,8]],["2015-07-09",11,[7],[7,3,6]],["2015-07-11",12,[7],[7,3,6]],["2015-07-11",12,[7],[7,3,6]],["2015-07-11",12,[7],[7,3,6]],["2015-07-11",12,[7],[7,3,6]],["2015-07-11",12,[7],[7,3,8,6]],["2015-07-19",24,[7],[7,3,8,11,6]],["2015-07-19",12,[6],[7,3,8,11,6]],["2015-07-19",17,[3],[7,3,8]],["2015-07-19",14,[7],[7,3]],["2015-07-21",2,[7],[7,3]],["2015-07-21",2,[7],[7,3]],["2015-07-21",2,[7],[7,3]],["2015-07-21",11,[3],[7,3,8,9]],["2015-07-25",12,[8],[7,3,5,8,9]],["2015-07-25",20,[3],[3,8]],["2015-07-30",17,[3],[3,5,8]],["2015-07-30",17,[5],[7,3,5,6]],["2015-08-08",20,[7],[7,3,6]],["2015-08-14",8,[7],[7,3,6]],["2015-08-14",33,[7],[7,3,6]],["2015-08-14",12,[7],[7,3,6]],["2015-08-14",12,[7],[7,3]],["2015-08-14",11,[3],[7,3,6]],["2015-08-22",12,[7],[7,3,6]],["2015-08-22",12,[3],[7,3,6]],["2015-08-22",12,[6],[7,3,6]],["2015-08-22",12,[3],[7,3]],["2015-08-22",11,[3],[7,5,9,3]],["2015-08-29",24,[7],[7,3,5,6]],["2015-08-30",12,[7],[7,3,5,6]],["2015-08-30",12,[7],[7,3,5,6]],["2015-08-30",12,[7],[7,3,5]],["2015-08-30",12,[5],[7,3,5]],["2015-08-30",12,[7],[7,3,5]],["2015-08-30",11,[5],[7,3,5]],["2015-09-01",21,[7],[7,3,5]],["2015-09-01",21,[7],[7,3,5]],["2015-09-01",21,[3],[7,3,5]],["2015-09-01",21,[7],[7,3,5]],["2015-09-01",21,[7],[7,3,5]],["2015-09-01",21,[5],[3,5,8,6]],["2015-09-05",12,[3],[7,3,5,8,9,6]],["2015-09-05",12,[7],[7,3,5,8,9,6]],["2015-09-05",12,[6],[7,3,5,8,9,6]],["2015-09-05",12,[8],[7,3,5,8]],["2015-09-18",21,[7],[7,3,5,1]],["2015-09-18",21,[5],[7,3,5,1]],["2015-09-18",17,[5],[7,3,5,1]],["2015-09-18",33,[3],[3]],["2015-09-25",16,["W",7,5,3],[7,3,5]],["2015-09-25",17,[7],[7,3,5]],["2015-09-25",17,[3],[3,8,6]],["2015-09-26",33,[6],[3,8,6]],["2015-09-26",17,[3],[7,3,5,8,6]],["2015-09-26",12,[7],[7]],["2015-09-26",16,["L"],[]],["2015-09-26",16,["L"],[3,5,8,11,6]],["2015-10-03",17,[3],[3,5,8,11,6]],["2015-10-03",17,[6],[3,5,8,6]],["2015-10-03",12,[6],[7,3,6]],["2015-10-12",11,[7],[7,3,5,8,6],"Complete Card by Lucanor"],["2015-10-18",12,[7],[7]],["2015-10-18",16,["W",7,8,3,5],[7,3,5,8]],["2015-10-18",21,[5],[7,3,5,8]],["2015-10-25",6,[5],[7,3,5,8]],["2015-10-25",12,[8],[7,3,5,8]],["2015-10-25",11,[7],[7,3,5,8,4,6]],["2015-11-03",12,[3],[7,3,5,8,4,6],"gavin's inaugural game"],["2015-11-03",12,[7],[7,3,5,8,4],"Win on Skalla +9 pts"],["2015-11-03",21,[7],[3,5,8,6,7],"Dennis Shutout"],["2015-11-04",16,["L"],[]],["2015-11-04",17,[3],[7,3,5,8,4]],["2015-11-04",20,[5],[5]],["2015-11-11",16,["L"],[]],["2015-11-11",16,[5,7,3],[7,3,5]],["2015-11-11",21,[7],[7,3,5]],["2015-11-11",21,[5],[7,3,5]],["2015-11-11",21,[7],[7,3,5,8,9,6]],["2015-11-12",21,[7],[7,3,5,8,9,6]],["2015-11-12",21,[9],[7,3,5,8,9,6]],["2015-11-12",21,[5],[7,3,5,8,9]],["2015-11-12",12,[3],[7,3,5,8,9]],["2015-11-12",12,[7],[7,3,5,1]],["2015-11-13",20,[8],[7,3,5,8,9]],["2015-11-13",21,[5],[3,5,8,9]],["2015-11-18",12,[8],[7,3,5,8,6]],["2015-11-18",21,[5],[7,3,5,8,6]],["2015-11-18",21,[6],[7,3,5,8,6]],["2015-11-18",21,[3],[7,3,5,8]],["2015-11-18",24,[7],[7]],["2015-11-22",20,[8],[3,5,8,9,6],"*Birthday pity win (Just Kidding)"],["2015-11-22",12,[5],[3,5,8]],["2015-11-22",12,[3],[3]],["2015-11-29",16,["L"],[7,3,5,8,6]],["2015-11-29",17,[7],[7,3,5,8,6],"Ian ends first with 5 tile qwirkle"],["2015-11-29",21,[5],[7,3,5,8]],["2015-11-29",12,[3],[3]],["2015-12-04",16,["W"],[3,8,9,4,6],"First On the brink expansion"],["2015-12-05",17,[3],[3,8,9,4,6]],["2015-12-05",12,[8],[3,8,9,4,6]],["2015-12-05",12,[3],[3,8,9,4,6]],["2015-12-05",33,[3],[3]],["2015-12-06",12,["W"],[],"original entry read \"Ling of\" \u2014 assumed Kings of Tokyo"],["2015-12-06",16,["W"],[7,3,5]],["2015-12-06",12,[3],[3,5,8]],["2015-12-14",20,[3],[3,5,8]],["2015-12-14",31,[5],[5]],["2015-12-20",16,["W"],[7,3,5,6]],["2015-12-20",12,[7],[7,3,5,6]],["2015-12-20",12,[3],[7,3,5,6]],["2015-12-20",11,[3],[7,3,6]],["2015-12-22",21,[6],[6]],["2015-12-22",16,["W"],[7,3,8,4]],["2015-12-22",20,[8],[7,3,5,8,11]],["2015-12-28",31,[8],[7,3,5,8]],["2015-12-28",12,[7],[7,3,5,11,6]],["2016-01-02",31,[7],[7,3,5,11,6]],["2016-01-02",17,[11],[7,3,5,11]],["2016-01-02",31,[7],[3,8,4,11,6,7]],["2016-01-03",31,[8],[3,5,8,4,11,6]],["2016-01-03",12,[3],[3]],["2016-01-03",17,[8],[7,3,5,8,11,6]],["2016-01-09",31,[8],[7,3,5,8,4,11,6],"US Board, Highest score 143"],["2016-01-09",7,[6],[7,3,5,6]],["2016-01-15",31,[5],[7,3,5,6]],["2016-01-15",31,[7],[7,3,5,8,9,6]],["2016-01-22",7,[6],[7,3,5,8,9,6]],["2016-01-22",7,[5],[7,3,5,8,9,6]],["2016-01-22",7,[5],[7,3,5]],["2016-01-27",11,[7],[7,3],"Perfect Card"],["2016-01-27",2,[3],[7,3]],["2016-01-27",2,[3],[7,3]],["2016-01-27",2,[7],[7,3]],["2016-01-27",2,[7],[7,3]],["2016-01-27",2,[7],[3,5,8,6,7]],["2016-02-20",31,[8],[7,3,5,6,8]],["2016-02-27",11,[7],[7,3,5,8,12,10,2],"Perfect Card, highest score Lucanor, 1700, see fridge tab"],["2016-03-05",23,[7],[7,3]],["2016-03-06",11,[3],[7,3]],["2016-03-06",2,[3],[7,3]],["2016-03-06",2,[3],[7,3]],["2016-03-06",2,[7],[7,3]],["2016-03-06",2,[7],[7,3,5,6]],["2016-03-11",34,[3],[3]],["2016-03-11",16,["W"],[]],["2016-03-11",16,["L"],[]],["2016-03-11",16,["W"],[3,5,8,11]],["2016-03-12",31,[3],[3,5,8,9,11]],["2016-03-12",31,[11],[7,3,5,8,11]],["2016-03-12",31,[8],[7,3,5,8]],["2016-03-12",34,[8],[7,3,5,8]],["2016-03-12",34,[3],[7,3,5,9,6]],["2016-03-19",31,[6],[7,3,5,9,6]],["2016-03-19",11,[3],[7,3]],["2016-03-24",11,[7],[7]],["2016-03-24",16,["L"],[7,3,5],"6 virulent"],["2016-03-25",31,[5],[7,3,5,6]],["2016-03-25",31,[7],[7]],["2016-03-25",16,["W"],[],"6 virulent"],["2016-03-31",16,["L"],[7,3,5],"6 virulent"],["2016-03-31",11,[3],[7,3]],["2016-04-01",11,[7],[7]],["2016-04-01",16,["L"],[7,3,8,12,10],"6 virulent"],["2016-04-08",17,[7],[3,5,8,4,2,11,7]],["2016-04-09",12,[2],[3,5,8,4,2,11]],["2016-04-09",17,[3],[3,5,8,4,2,11]],["2016-04-09",31,[5],[7,3,5,8,4]],["2016-04-09",34,[3],[7,3]],["2016-04-14",11,[3],[3],"perfect game for den, ~1500"],["2016-04-14",16,["L"],[7,3,5,8,11]],["2016-04-16",31,[11],[7,3,5,8,11]],["2016-04-16",20,[3],[7,3]],["2016-04-21",11,[3],[7,3,5,8,4],"perfect game 1650"],["2016-04-22",30,[5],[7,3,5],"UK, first time"],["2016-04-23",30,[3],[7,3],"UK, first time"],["2016-04-23",30,[7],[7,3],"UK, first time"],["2016-04-23",11,[3],[7,3]],["2016-04-27",30,[3],[7,3],"UK"],["2016-04-27",11,[3],[7,3,5,8]],["2016-04-29",30,[5],[5],"uk"],["2016-04-29",20,[],[7,3],"Pictures taken for later completion, Ian is out"],["2016-04-29",30,[7],[7,3],"uk"],["2016-04-29",30,[7],[7,3],"uk"],["2016-04-29",11,[3],[3,8,4,11]],["2016-05-07",30,[11],[7,3,5,8,4,11],"uk"],["2016-05-07",28,[7],[7,3],"pen, first run"],["2016-05-11",11,[3],[7,3,5,4]],["2016-05-14",28,[5],[7,3,5,4],"Pen"],["2016-05-14",28,[5],[7,3,5,4],"Pen"],["2016-05-14",17,[3],[3,5,11]],["2016-05-22",28,[3],[7,3,5],"pen"],["2016-05-22",28,[7],[7,3,5],"pen"],["2016-05-22",28,[7],[7,3],"pen"],["2016-05-23",28,[7],[7,3],"pen"],["2016-05-23",28,[7],[7,3],"pen"],["2016-05-23",11,[3],[7,3,5,8,4]],["2016-05-28",23,[4],[7,3,5,4]],["2016-06-02",28,[5],[7,3,5],"pen"],["2016-06-02",28,[7],[7,3,5,8,4],"pen"],["2016-06-03",28,[7],[7,3,5,8,4],"pen"],["2016-06-03",5,[7],[7,3,5],"first game"],["2016-06-03",5,[7],[7,3]],["2016-06-04",5,[7],[7,3,5]],["2016-06-04",5,[7],[7,3,5]],["2016-06-04",5,[5],[7,3,5]],["2016-06-04",5,[7],[7,3]],["2016-06-09",5,[7],[7,3]],["2016-06-09",11,[3],[3,5,6]],["2016-06-10",17,[6],[7,3,5,6]],["2016-06-10",5,[7],[7,3,5]],["2016-06-10",5,[7],[7,3,5]],["2016-06-10",34,[3],[7,3,5]],["2016-06-10",34,[7],[7,3,5]],["2016-06-10",34,[3],[3,5]],["2016-06-18",30,[5],[7,3,5],"uk"],["2016-06-18",5,[7],[7,3,5]],["2016-06-18",5,[3],[7,3,5]],["2016-06-18",34,[3],[7,3,8,6]],["2016-06-25",5,[8],[7,3,8]],["2016-06-25",5,[7],[7,3,5]],["2016-07-01",5,[5],[7,3,5]],["2016-07-01",5,[5],[7,3,5]],["2016-07-01",34,[3],[7,3,5]],["2016-07-01",34,[5],[7,3,5]],["2016-07-02",5,[7],[7,3]],["2016-07-02",5,[7],[7,3]],["2016-07-02",11,[7],[7,3]],["2016-07-02",30,[7],[7,3],"uk"],["2016-07-02",5,[3],[7,3,8,9,4]],["2016-07-09",20,[9,7],[7,3,9]],["2016-07-09",5,[7],[7,3]],["2016-07-09",5,[7],[7,3]],["2016-07-30",5,[7],[7,3]],["2016-07-30",5,[7],[7,3,6]],["2016-07-30",28,[7],[7,3],"Pen"],["2016-07-30",11,[3],[7,3]],["2016-07-30",34,[7],[7,3]],["2016-07-30",34,[3],[7,3]],["2016-07-30",34,[7],[7,3]],["2016-07-31",5,[7],[7,3]],["2016-07-31",5,[7],[7,3]],["2016-07-31",11,[3],[7,3]],["2016-07-31",34,[7],[7,3]],["2016-07-31",34,[3],[7,3]],["2016-07-31",34,[3],[7,3,5]],["2022-02-12",0,[3],[7,3,5,8]],["2022-02-12",0,[7],[7,3,5,8]],["2022-02-12",19,[5],[7,3,5,8]],["2022-04-14",19,[3],[7,3,5]],["2022-04-14",15,[7],[7]],["2022-04-16",15,[7],[7,3,5]],["2022-04-16",19,[7],[7,3,5,8]],["2022-04-22",19,[7],[7,3,8]],["2022-04-22",0,[8],[7,3,5,8]],["2022-05-06",11,[7],[7,3]],["2022-05-06",11,[3],[7,3,5]],["2022-05-06",19,[3],[7,3,5]],["2022-05-06",0,[7],[7,3,5,8]],["2022-05-14",19,[5],[7,3,5]],["2022-05-14",11,[7],[7,3]],["2022-05-14",11,[3],[7,3,5]],["2022-05-14",0,[5],[7,3,5]],["2022-05-22",22,[3],[7,3,9]],["2022-05-22",22,[3],[7,3,9]],["2022-05-22",19,[3],[7,3,5]],["2022-05-27",11,[3],[7,3,5,8]],["2022-05-27",20,[7],[7,3],"not finished, Lucanor leads with South and North america"],["2022-09-16",19,[7],[7,3]],["2022-09-24",0,[7],[7,3,5]],["2022-09-24",19,[3],[7,3,5,8]],["2022-10-28",0,[5],[7,3,5,8]],["2022-10-28",0,[3],[7,3,5,8]],["2022-10-28",19,[3],[7,3,5]],["2022-11-11",0,[3],[7,3,5,8]],["2022-11-11",0,[7],[7,3,5,8]],["2022-11-11",19,[3],[7,3,5,8]],["2022-12-23",0,[5],[7,3,5,8]],["2022-12-23",0,[7],[7,3,5,8]],["2022-12-23",19,[7],[7,3,5,8]],["2022-12-28",0,[3],[7,3,5,8,9]],["2022-12-28",0,[7],[7,3,5,8,9]],["2022-12-28",19,[7],[7,3,5,8]],["2023-01-06",19,[7],[7,3,5,8,9]],["2023-01-27",11,[5],[7,3,5]],["2023-01-27",19,[7],[7,3,5,8]],["2023-02-03",23,[7],[7,3,5]],["2023-02-11",11,[3],[7,3]],["2023-02-11",19,[7],[7,3,5,8]],["2023-02-19",15,[7],[7,3,5]],["2023-02-19",15,[7],[7,3,5]],["2023-02-19",19,[3],[7,3,5]],["2023-02-24",15,[3],[7,3,5]],["2023-03-10",18,[7],[7,3,5,8]],["2023-03-17",20,[5],[7,3,5,8]],["2023-03-18",18,[7],[7,3,5]],["2023-04-06",20,[7],[7,3,8],"Ended early, 'tie went to current champion' (Lucanor had Australie, 3 properties from NA, which was his mission)"],["2023-04-06",20,[7],[7,3,5,8]],["2023-05-05",30,[8],[7,3,8],"uk"],["2023-05-05",20,[8],[7,3,8]],["2023-05-19",18,[5],[7,3,8,5],"First completed game (200k)"],["2023-05-21",19,[3],[7,3,5]],["2023-05-26",18,[7],[7,3,5],"first complete (300k)"],["2023-07-13",12,[8],[7,3,5,8,9]],["2023-07-13",12,[9],[7,3,5,9]],["2023-07-27",12,[5],[7,3,5]],["2023-07-27",15,[3],[7,3]],["2023-07-27",11,[7],[7,3,5,8,9]],["2023-08-03",15,[7],[7,3,5]],["2023-08-03",26,[5],[7,3,5],"india, ian won by 1 pt"],["2023-08-03",12,[3],[7,3,5]],["2023-08-03",12,[7],[7,3,5]],["2023-08-03",12,[3],[7,3,5]],["2023-08-04",22,[3],[7,3]],["2023-08-04",11,[3],[7,3]],["2023-08-04",11,[7],[7,3]],["2023-08-04",11,[7],[7,3,5]],["2023-08-05",15,[5],[7,3,5]],["2023-08-05",12,[3],[7,3,5]],["2023-08-05",12,[7],[7,3]],["2023-08-05",11,[3],[7,3],"record 1753 score, but not a perfect card"],["2023-08-05",32,[3],[7,3]],["2023-08-05",11,[3],[7,3]],["2023-08-05",11,[7],[7,3]],["2023-08-12",15,[7],[7,3,5]],["2023-08-12",12,[7],[7,3,5]],["2023-08-12",12,[3],[7,3]],["2023-08-12",22,[7],[7,3,5]],["2023-08-19",12,[3],[7,3,5,8,9]],["2023-08-19",12,[8],[7,3,8]],["2023-08-19",12,[3],[7,3,8]],["2023-08-19",12,[7],[7,3,8]],["2023-08-19",12,[8],[7,3,5,8]],["2023-08-20",18,[7],[7,3,5,8,9]],["2023-08-23",12,[7],[7,3,5]],["2023-08-23",18,[7],[7,3,5]],["2023-08-25",12,[11],[7,3,5,11]],["2023-08-25",12,[7],[7,3,5]],["2023-08-25",18,[7],[7,3,5]],["2023-09-08",18,[5],[7,3,5,11],"Not finished, but Ian had the most cash"],["2023-09-15",29,[3],[7,3,5],"swiss"],["2023-09-15",29,[5],[7,3,5,8],"swiss"],["2023-09-16",11,[7],[7,3]],["2023-09-16",11,[3],[7,3]],["2023-09-16",11,[3],[7,3,11]],["2023-09-16",12,[7],[7,3,5]],["2023-09-22",25,[7],[7,3,8],"europe"],["2023-09-22",10,[3],[7,3]],["2023-09-26",11,[3],[7,3]],["2023-09-26",11,[3],[7,3]],["2023-09-26",4,[3],[7,3,8]],["2023-09-29",18,[5],[7,3,5]],["2023-09-30",11,[3],[7,3]],["2023-09-30",11,[3],[7,3]],["2023-09-30",4,[7],[7,3,5]],["2023-10-03",4,[3],[7,3,5]],["2023-10-04",11,[3],[7,3]],["2023-10-04",11,[7],[7,3]],["2023-10-04",4,[7],[7,3]],["2023-10-06",18,[3],[7,3]],["2023-10-06",4,[7],[7,3]],["2023-10-08",11,[3],[7,3]],["2023-10-08",11,[3],[7,3]],["2023-10-08",18,[7],[7,3]],["2023-10-12",11,[3],[7,3]],["2023-10-12",11,[3],[7,3]],["2023-10-12",18,[7],[7,3]],["2023-10-18",11,[3],[7,3]],["2023-10-18",4,[3],[7,3]],["2023-10-18",4,[7],[7,3]],["2023-10-19",11,[3],[7,3],"New record (with Super Scala)"],["2023-10-19",4,[3],[7,3]],["2023-10-20",18,[7],[7,3]],["2023-10-24",11,[3],[7,3]],["2023-10-24",11,[7],[7,3]],["2023-10-24",4,[3],[7,3]],["2023-10-24",4,[3],[7,3,5]],["2023-10-25",14,[3],[7,3],"NFL"],["2023-10-25",11,[3],[7,3]],["2023-10-25",4,[3],[7,3]],["2023-10-26",4,[7],[7,3]],["2023-10-27",11,[3],[7,3]],["2023-10-27",11,[3],[7,3]],["2023-10-27",4,[7],[7,3]],["2023-10-27",4,[7],[7,3]],["2023-10-31",11,[7],[7,3]],["2023-10-31",4,[3],[7,3]],["2023-11-08",11,[7],[7,3]],["2023-11-08",11,[7],[7,3]],["2023-11-08",4,[3],[7,3]],["2023-11-10",18,[7],[7,3],"completed game"],["2023-11-11",11,[3],[7,3,9]],["2023-11-11",4,[7],[7,3,8]],["2023-11-16",18,[7],[7,3]],["2023-11-16",4,[7],[7,3]],["2023-11-22",11,[3],[7,3]],["2023-11-22",11,[7],[7,3]],["2023-11-22",4,[3],[7,3]],["2023-11-26",11,[7],[7,3,5]],["2023-11-26",4,[5],[7,3,5]],["2023-12-01",4,[7],[7,3,5,8]],["2023-12-01",9,[7],[7,3,5]],["2023-12-02",11,[7],[7,3]],["2023-12-02",11,[3],[7,3]],["2023-12-02",4,[7],[7,3,5,8]],["2023-12-06",11,[3],[7,3]],["2023-12-06",1,[7],[7,3],"First complete game, 2nd try"],["2023-12-07",4,[3],[7,3]],["2023-12-08",4,[3],[7,3,8]],["2023-12-08",9,[7],[7,3,5],"first 2 lap race, Italy"],["2023-12-12",11,[3],[7,3]],["2023-12-12",4,[3],[7,3]],["2023-12-12",4,[7],[7,3,8]],["2023-12-29",18,[7],[7,3,5,8,9]],["2023-12-29",7,[7],[7,3,5,8,9]],["2023-12-29",7,[7],[7,3]],["2024-01-05",19,[3],[7,3,5,8]],["2024-01-05",18,[7],[7,3,5,8,9],"epic win, 100k exactly and needed a 6 to win (1 die)"],["2024-01-12",11,[7],[7,3]],["2024-01-12",4,[7],[7,3]],["2024-01-12",11,[3],[7,3]],["2024-01-12",4,[7],[7,3,5,8],"100k exact again"],["2024-01-19",11,[5],[7,3,5]],["2024-01-19",4,[3],[7,3]],["2024-01-26",17,[8],[7,3,8,4]],["2024-01-26",4,[4],[7,3,5,4]],["2024-02-16",15,[7],[7,3,5,8]],["2024-02-16",4,[5],[7,3,8,4,5]],["2024-02-23",15,[7],[7,3,5,8]],["2024-02-23",4,[3],[7,3,5,8]],["2024-03-01",23,[7],[7,3,8]],["2024-03-01",4,[7],[7,3,5,8]],["2024-03-23",4,[7],[7,3,8]],["2024-03-29",15,[3],[7,3,5]],["2024-03-29",4,[7],[7,3,5,8,9]],["2024-04-12",23,[5],[7,3,5]],["2024-05-03",23,[7],[7,3,5,8]],["2024-05-03",4,[7],[7,3,5,8]],["2024-05-10",11,[3],[7,3]],["2024-05-10",4,[7],[7,3]],["2024-05-10",11,[7],[7,3,5,8]],["2024-05-11",4,[3],[7,3,8]],["2024-05-11",20,[7],[7,3]],["2024-05-17",0,[5],[7,3,8,5]],["2024-05-31",18,[7],[7,3,5,8]],["2024-06-07",15,[7],[7,3,5]],["2024-06-07",4,[7],[7,3,5]],["2024-06-22",0,[5],[7,3,5]],["2024-07-01",19,[7],[7,3,5]],["2024-07-08",4,[7],[7,3,8,9]],["2024-07-15",4,[7],[7,3,5,8]],["2024-07-22",4,[3],[7,3,5,8]],["2024-09-21",4,[7],[7,3,5,8]],["2024-10-05",18,[7],[7,3,5,8]],["2024-10-12",15,[3],[7,3,5]],["2024-10-12",18,[3],[7,3,5]],["2024-10-12",11,[3],[7,3,5]],["2024-11-08",18,[3],[7,3,5]],["2024-11-17",20,[],[7,3,5,8]],["2024-11-24",11,[3],[7,3,5]],["2024-11-24",15,[5],[7,3,5]],["2024-11-24",4,[7],[7,3,5,8]],["2024-12-13",11,[5],[7,3,5]],["2024-12-13",15,[5],[7,3,5]],["2024-12-13",4,[5],[7,3,5]],["2024-12-13",4,[7],[7,3]],["2024-12-20",18,[7],[7,3,5]],["2024-12-20",11,[3],[7,3,5]],["2024-12-28",11,[7],[7,3,8,9]],["2024-12-28",18,[3],[7,3,5,8]],["2025-01-03",19,[3],[7,3,5]],["2025-01-03",5,[5],[7,3,5]],["2025-01-03",5,[7],[7,3,5]],["2025-01-03",34,[3],[7,3,5]],["2025-01-03",34,[3],[7,3,5]],["2025-01-10",18,[7],[7,3]],["2025-01-10",34,[7],[7,3]],["2025-01-10",34,[7],[7,3]],["2025-01-10",34,[3],[7,3]],["2025-01-10",5,[7],[7,3,5]],["2025-01-18",4,[3],[7,3,5]],["2025-01-18",27,[5],[7,3,5],"First Time Played"],["2025-01-18",16,[7,3,5],[7,3,5]],["2025-01-31",25,[3],[7,3,5]],["2025-01-31",4,[7],[7,3,5]],["2025-02-07",4,[9],[7,3,5,9]],["2025-02-07",5,[3],[7,3,5,9]],["2025-02-22",5,[7],[7,3,5]],["2025-02-22",4,[7],[7,3,5]],["2025-03-01",11,[7],[7,3]],["2025-03-01",4,[3],[7,3]],["2025-03-01",4,[7],[7,3]],["2025-03-07",18,[7],[7,3,5,8]],["2025-03-13",11,[3],[7,3]],["2025-03-13",11,[7],[7,3]],["2025-03-13",4,[3],[7,3]],["2025-03-14",11,[3],[7,3]],["2025-03-14",11,[7],[7,3]],["2025-03-14",4,[7],[7,3]],["2025-03-14",4,[7],[7,3]],["2025-03-14",4,[3],[7,3]],["2025-03-18",4,[7],[7,3,5]],["2025-03-22",4,[7],[7,3,5]],["2025-03-22",4,[7],[7,3,5]],["2025-03-28",5,[3],[7,3,5]],["2025-03-28",11,[5],[7,3,5]],["2025-03-28",5,[3],[7,3,5]],["2025-03-28",4,[3],[7,3,5]],["2025-03-29",4,[5],[7,3,5],"Ian got caught (-50k), then got his home base as destination and won"],["2025-03-29",34,[7],[7,3]],["2025-03-29",34,[3],[7,3]],["2025-03-29",11,[3],[7,3]],["2025-04-03",11,[3],[7,3,5,8]],["2025-04-03",12,[3],[7,3,5,8]],["2025-04-03",4,[8],[7,3,5,8],"first Boxcars win for Maek"],["2025-04-05",11,[7],[7,3]],["2025-04-05",11,[7],[7,3]],["2025-04-05",11,[7],[7,3]],["2025-04-05",4,[7],[7,3]],["2025-04-05",11,[7],[7,3]],["2025-04-13",11,[3],[7,3]],["2025-04-13",11,[3],[7,3]],["2025-04-13",4,[3],[7,3]],["2025-04-13",4,[7],[7,3]],["2025-04-17",5,[8],[7,3,8,4]],["2025-04-17",5,[7],[7,3,8,4]],["2025-04-17",4,[3],[7,3,5,8,4]],["2025-04-17",4,[3],[7,3]],["2025-04-20",11,[7],[7,3]],["2025-04-20",4,[3],[7,3]],["2025-04-20",4,[3],[7,3]],["2025-04-24",11,[7],[7,3]],["2025-04-24",4,[3],[7,3]],["2025-04-25",11,[3],[7,3]],["2025-04-25",11,[7],[7,3]],["2025-04-25",4,[7],[7,3]],["2025-05-02",11,[3],[7,3]],["2025-05-02",4,[7],[7,3]],["2025-05-02",4,[3],[7,3]],["2025-05-08",3,[8],[7,3,8],"First game"],["2025-05-09",11,[7],[7,3]],["2025-05-09",3,[7],[7,3]],["2025-05-16",3,[3],[7,3,5]],["2025-05-18",3,[5],[7,3,5,0]],["2025-05-23",3,[7],[7,3,8,0]],["2025-05-23",11,[7],[7,3]],["2025-05-30",3,[7],[7,3,5],"first playthrough with new London fixed"],["2025-06-13",3,[3],[7,3,5]],["2025-06-13",11,[3],[7,3,5]],["2025-06-20",4,[3],[7,3,5,0]],["2025-06-20",11,[7],[7,3]],["2025-06-28",3,[3],[7,3,5,0]],["2025-06-28",11,[7],[7,3]],["2025-07-04",4,[3],[7,3]],["2025-07-04",4,[7],[7,3]],["2025-07-04",11,[7],[7,3]],["2025-07-11",4,[3],[7,3,5]],["2025-07-11",4,[3],[7,3]],["2025-07-18",18,[0],[7,3,5,0]],["2025-08-29",3,[5],[7,3,5,8,0],"didn't finish...was given to ian"],["2025-09-05",3,[5,7],[7,3,5]],["2025-09-05",3,[3],[7,3,5,0]],["2025-09-13",3,[7],[7,3,5]],["2025-09-20",11,[7],[7,3,0]],["2025-09-20",14,[7,0],[7,3,0]],["2025-09-27",11,[7],[7,3]],["2025-09-27",14,[7],[7,3]],["2025-09-27",11,[7],[7,3]],["2025-10-03",11,[3],[7,3,0]],["2025-10-03",4,[3],[7,3,0]],["2025-10-10",11,[3],[7,3,5]],["2025-10-10",15,[7],[7,3,5]],["2025-10-10",4,[5],[7,3,5]],["2025-10-11",11,[7],[7,3,0]],["2025-10-11",4,[3],[7,3,0]],["2025-10-18",11,[7],[7,3,0]],["2025-10-18",4,[3],[7,3,0]],["2025-10-31",4,[5],[7,3,5,0]],["2025-11-07",11,[7],[7,3,5]],["2025-11-07",4,[5],[7,3,5]],["2025-11-10",11,[0],[7,3,0]],["2025-11-10",4,[3],[7,3,0]],["2025-11-14",15,[5],[7,3,5]],["2025-11-14",15,[5],[7,3,5]],["2025-11-14",4,[7],[7,3,5]],["2025-11-21",18,[8],[7,3,5,8,9],"MArtin leff early, Mark's Birthday"],["2025-12-13",4,[7],[7,5,8,9],"first intercity Markham invitational"],["2025-12-19",11,[7],[7,3,5]],["2025-12-19",15,[7],[7,3,5]],["2025-12-19",4,[3],[7,3,5]],["2025-12-23",15,[3],[7,3,0]],["2025-12-23",4,[3],[7,3,0]],["2025-12-29",15,[3],[7,3,5]],["2025-12-29",15,[3],[7,3,5]],["2025-12-29",0,[3],[7,3,5]],["2025-12-29",4,[5],[7,3,5]],["2026-01-02",4,[7],[7,3,5,8,9]],["2026-01-09",15,[5],[7,3,5]],["2026-01-09",4,[7],[7,3,5]],["2026-01-16",18,[7],[7,3,5,8]],["2026-01-23",15,[3],[7,3,5]],["2026-01-23",15,[3],[7,3,5]],["2026-01-23",4,[5],[7,3,5]],["2026-01-30",15,[5],[7,3,5]],["2026-01-30",15,[7],[7,3,5]],["2026-01-30",4,[7],[7,3,5]],["2026-02-07",4,[7],[7,3,5,8,0]],["2026-02-07",15,[7],[7,3,5,8]],["2026-04-03",15,[7],[7,3,5,0]],["2026-04-03",4,[3],[7,3,5,0]],["2026-04-06",15,[7],[7,3,5]],["2026-04-06",4,[7],[7,3,5]],["2026-04-06",11,[3],[7,3]],["2026-04-10",11,[7],[7,3,5]],["2026-04-10",4,[7],[7,3,5]],["2026-04-17",15,[7],[7,3,5,0]],["2026-04-17",4,[3],[7,3,5,0],"early ellimination for Allister, no properties"],["2026-04-17",11,[7],[7,3,5]],["2026-04-24",11,[7],[7,3]],["2026-04-24",4,[3],[7,3]],["2026-04-24",4,[7],[7,3]],["2026-04-24",11,[3],[7,3]],["2026-05-01",18,[3],[7,3,5,8,0]],["2026-05-15",4,[3],[7,3,8,0]],["2026-05-22",4,[7],[7,3,5],"test new rules on crossing rail lines, and NB/fur transfers"],["2026-05-22",4,[5],[7,3,5]],["2026-05-29",11,[3],[7,3,5]],["2026-05-29",4,[3],[7,3,5]],["2026-05-29",11,[7],[7,3]],["2026-06-06",18,[8],[7,3,5,8,9]],["2026-06-13",4,[3],[7,3,5,0]],["2026-06-13",11,[3],[7,3,5]]];


function seqOf(r) {
  if (r.seq !== undefined) return r.seq;
  const t = parseInt(String(r.id).split("-")[1], 10);
  return isNaN(t) ? 1e15 : t;
}

const COOP_GAMES = new Set(["Pandemic"]);
const STORAGE_KEY = "gamenight-additions-v1";
const SYNC_HISTORY_KEY = "gamenight-synchistory-v1";
const TOKEN_KEY = "gamenight-gh-token";
const GH_OWNER = "Ronacul";
const GH_REPO = "game-tracker";
const GH_BRANCH = "master";
const GH_DATA_PATH = "additions.json";

// Game night cutoff: if it's before 5 AM, default to yesterday's date.
// Game nights run late — logging at 1 AM should still count as that evening's session.
const GAME_NIGHT_CUTOFF_HOUR = 5;

function gameNightDate() {
  const now = new Date();
  if (now.getHours() < GAME_NIGHT_CUTOFF_HOUR) {
    now.setDate(now.getDate() - 1);
  }
  return now.toISOString().slice(0, 10);
}

function logSync(action, detail) {
  try {
    const history = JSON.parse(localStorage.getItem(SYNC_HISTORY_KEY) || "[]");
    history.unshift({ ts: new Date().toISOString(), action, detail });
    if (history.length > 30) history.length = 30;
    localStorage.setItem(SYNC_HISTORY_KEY, JSON.stringify(history));
  } catch (e) { /* best-effort */ }
}

function getSyncHistory() {
  try {
    return JSON.parse(localStorage.getItem(SYNC_HISTORY_KEY) || "[]");
  } catch (e) { return []; }
}

function b64EncodeUnicode(str) {
  return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16))));
}

async function ghFetchAdditions() {
  const res = await fetch(GH_DATA_PATH, { cache: "no-store" });
  if (!res.ok) throw new Error("no remote file");
  return res.json();
}

async function ghPushAdditions(json, message) {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return { ok: false, reason: "no-token" };
  const url = `https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/${GH_DATA_PATH}`;
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };

  const getRes = await fetch(url, { headers });
  let sha;
  if (getRes.status === 200) {
    sha = (await getRes.json()).sha;
  } else if (getRes.status !== 404) {
    const detail = await getRes.json().catch(() => ({}));
    throw new Error(detail.message || `GitHub GET failed (${getRes.status})`);
  }

  const body = { message, content: b64EncodeUnicode(json), branch: GH_BRANCH };
  if (sha) body.sha = sha;

  const putRes = await fetch(url, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!putRes.ok) {
    const detail = await putRes.json().catch(() => ({}));
    throw new Error(detail.message || `GitHub save failed (${putRes.status})`);
  }
  return { ok: true };
}

const T = {
  felt: "#1E3A2C",
  feltDark: "#142A1F",
  cream: "#F4EEDC",
  creamDim: "#E8E0C8",
  graphite: "#3A382F",
  graphiteSoft: "#6B675A",
  red: "#B33A2B",
  line: "#C9C2A8",
};

function normalizeSeed() {
  return SEED.map((r, i) => ({
    id: "seed-" + i,
    seq: i,
    date: r[0],
    game: SEED_GAMES[r[1]],
    winners: r[2].map((w) => (w === "W" ? "Win" : w === "L" ? "Loss" : SEED_PLAYERS[w])),
    players: r[3].map((p) => SEED_PLAYERS[p]),
    notes: r[4] || "",
    seed: true,
  }));
}

const GAME_PALETTE = [
  "#B33A2B", // red
  "#2B5FA8", // rail blue
  "#C9931E", // mustard
  "#3E7C4F", // green
  "#7B4FA3", // purple
  "#C2611E", // burnt orange
  "#2F8C8C", // teal
  "#A83263", // magenta
  "#5B6E2F", // olive
  "#6B4A2B", // walnut
];
const OTHER_COLOR = "#8B877A";

function TallyMarks({ games, colorFor }) {
  const groups = [];
  for (let i = 0; i < games.length; i += 5) groups.push(games.slice(i, i + 5));
  return (
    <span style={{ display: "inline-flex", flexWrap: "wrap", gap: 7, alignItems: "center" }}>
      {groups.map((g, gi) => (
        <svg key={gi} width={g.length === 5 ? 22 : g.length * 5 + 2} height="20" style={{ overflow: "visible" }}>
          {g.slice(0, 4).map((game, i) => (
            <line
              key={i}
              x1={3 + i * 5}
              y1={2 + (i % 2)}
              x2={3.8 + i * 5}
              y2={18 - ((i + 1) % 2)}
              stroke={colorFor(game)}
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <title>{game}</title>
            </line>
          ))}
          {g.length === 5 && (
            <line x1="0" y1="15" x2="21" y2="4" stroke={colorFor(g[4])} strokeWidth="1.8" strokeLinecap="round">
              <title>{g[4]}</title>
            </line>
          )}
        </svg>
      ))}
    </span>
  );
}

function StackBar({ winList, max, colorFor }) {
  const counts = {};
  winList.forEach((g) => (counts[g] = (counts[g] || 0) + 1));
  const segs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = winList.length;
  const w = max > 0 ? Math.max(2, (total / max) * 100) : 0;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 14 }}>
        <div style={{ width: w + "%", height: "100%", display: "flex", borderRadius: 2, overflow: "hidden" }}>
          {segs.map(([game, n]) => (
            <div
              key={game}
              title={`${game}: ${n}`}
              style={{ width: (n / total) * 100 + "%", background: colorFor(game), minWidth: 1 }}
            />
          ))}
        </div>
      </div>
      <span className="mono" style={{ minWidth: 34, textAlign: "right", fontSize: 13 }}>{total}</span>
    </div>
  );
}

function Card({ children, style }) {
  return (
    <div
      style={{
        background: T.cream,
        borderRadius: 6,
        padding: "14px 16px",
        boxShadow: "0 2px 0 rgba(0,0,0,0.35)",
        backgroundImage: `repeating-linear-gradient(transparent, transparent 27px, rgba(58,56,47,0.07) 27px, rgba(58,56,47,0.07) 28px)`,
        color: T.graphite,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Chip({ active, onClick, children, small }) {
  return (
    <button
      onClick={onClick}
      style={{
        border: `1.5px solid ${active ? T.red : T.line}`,
        background: active ? T.red : "transparent",
        color: active ? T.cream : T.graphite,
        borderRadius: 999,
        padding: small ? "3px 10px" : "6px 13px",
        fontSize: small ? 12 : 13,
        fontFamily: "'Public Sans', sans-serif",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

function SyncSettings({ onClose, onPull, onPush, additions, overrides }) {
  const [token, setToken] = React.useState(() => localStorage.getItem(TOKEN_KEY) || "");
  const [saved, setSaved] = React.useState(false);
  const [syncMsg, setSyncMsg] = React.useState("");
  const [syncing, setSyncing] = React.useState(false);
  const [history, setHistory] = React.useState(() => getSyncHistory());
  const hasToken = !!localStorage.getItem(TOKEN_KEY);

  const pendingCount = additions.length + Object.keys(overrides).length;

  function saveToken() {
    if (token.trim()) {
      localStorage.setItem(TOKEN_KEY, token.trim());
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function clearToken() {
    localStorage.removeItem(TOKEN_KEY);
    setToken("");
  }

  async function doPull() {
    setSyncing(true);
    setSyncMsg("Pulling from GitHub…");
    try {
      await onPull();
      setSyncMsg("✓ Pulled — local data updated from GitHub");
      logSync("pull", "refreshed from remote");
      setHistory(getSyncHistory());
    } catch (e) {
      setSyncMsg("Pull failed: " + e.message);
      logSync("pull-fail", e.message);
      setHistory(getSyncHistory());
    }
    setSyncing(false);
  }

  async function doPush() {
    setSyncing(true);
    setSyncMsg("Pushing to GitHub…");
    const result = await onPush();
    if (result && !result.ok) {
      setSyncMsg("Push failed: " + result.error);
    } else {
      setSyncMsg("✓ Pushed — published to GitHub");
    }
    setHistory(getSyncHistory());
    setSyncing(false);
  }

  function fmtTs(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " +
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }

  const actionIcon = { push: "⬆", pull: "⬇", save: "💾", "push-fail": "⬆✗", "pull-fail": "⬇✗" };

  return (
    <div>
      {/* Sync actions */}
      <Card style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="display" style={{ color: T.red, fontSize: 15 }}>SYNC</div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", color: T.graphiteSoft, fontSize: 18, cursor: "pointer" }}>
            ×
          </button>
        </div>

        <div style={{ fontSize: 13, color: T.graphiteSoft, marginTop: 8, lineHeight: 1.5 }}>
          {hasToken
            ? `✓ Token configured — ${pendingCount} local change${pendingCount === 1 ? "" : "s"}`
            : "No token — saves stay on this device only"}
        </div>

        {hasToken && (
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button
              onClick={doPull}
              disabled={syncing}
              style={{
                flex: 1, padding: 11, borderRadius: 5, border: `1.5px solid ${T.line}`, background: "transparent",
                color: syncing ? T.graphiteSoft : T.graphite, fontWeight: 700, fontSize: 13, cursor: syncing ? "default" : "pointer",
              }}
            >
              ⬇ PULL
            </button>
            <button
              onClick={doPush}
              disabled={syncing}
              style={{
                flex: 1, padding: 11, borderRadius: 5, border: "none", background: syncing ? T.graphiteSoft : T.red,
                color: T.cream, fontFamily: "'Alfa Slab One', serif", fontSize: 13, letterSpacing: "0.04em",
                cursor: syncing ? "default" : "pointer",
              }}
            >
              ⬆ PUSH
            </button>
          </div>
        )}

        {syncMsg && (
          <div className="mono" style={{
            fontSize: 12, marginTop: 10, padding: "8px 10px", borderRadius: 4,
            border: `1px solid ${T.line}`, color: T.graphite, lineHeight: 1.5,
          }}>
            {syncMsg}
          </div>
        )}
      </Card>

      {/* Sync history */}
      {history.length > 0 && (
        <Card style={{ marginBottom: 12 }}>
          <div className="display" style={{ color: T.red, fontSize: 13, marginBottom: 8 }}>SYNC HISTORY</div>
          {history.slice(0, 1).map((h, i) => (
            <div key={i} className="mono" style={{ fontSize: 12, color: T.graphite, padding: "4px 0" }}>
              {actionIcon[h.action] || "•"} {h.action} · {fmtTs(h.ts)} — {h.detail}
            </div>
          ))}
          {history.length > 1 && (
            <details style={{ marginTop: 4 }}>
              <summary style={{ fontSize: 11, color: T.graphiteSoft, cursor: "pointer" }}>
                Older entries ({history.length - 1})
              </summary>
              {history.slice(1).map((h, i) => (
                <div key={i} className="mono" style={{ fontSize: 11, color: T.graphiteSoft, padding: "3px 0" }}>
                  {actionIcon[h.action] || "•"} {h.action} · {fmtTs(h.ts)} — {h.detail}
                </div>
              ))}
            </details>
          )}
        </Card>
      )}

      {/* What's new */}
      <Card style={{ marginBottom: 12 }}>
        <details>
          <summary className="display" style={{ fontSize: 13, color: T.red, cursor: "pointer" }}>WHAT'S NEW</summary>
          <div style={{ marginTop: 10 }}>
            {[
              ["Aug 15, 2026", "🔀 Reorder games within a night", "History rows for the same date now show ▲/▼ arrows to fix the play order if it was entered wrong."],
              ["Aug 15, 2026", "📜 History ordering fix", "The log now shows the last game played on top globally — no more grouping by day with oldest-first within each night."],
              ["Aug 9, 2026", "🐛 Midnight date fix", "Games played past midnight were landing on the wrong date. Fixed — Saturday night games stay on Saturday."],
              ["Aug 9, 2026", "☁️ Sync improvements", "Local and remote data now merge instead of overwriting. Sync history log tracks push/pull activity."],
              ["Jul 12, 2026", "🏆 Champ belts & Streaks tab", "New Streaks tab: active win streaks, all-time records, belt holders (current champ per game), cold streaks, and attendance stats."],
              ["Jul 12, 2026", "🎯 Per-game stats", "Tap any game on the Games tab for a full breakdown — leaderboard, play history, and link to Rail Baron Tracker."],
              ["Jul 12, 2026", "➕ Add new games", "Games tab has an 'add new game' button so custom games don't need seed data."],
              ["Jul 12, 2026", "☁️ GitHub sync", "Publish your additions directly to the repo. Pull to load everyone's data. Token setup in ⚙ settings."],
              ["Jul 12, 2026", "🎲 Launch", "Game Night Tracker goes live — 677 games imported from the spreadsheet (2015–2026). Scorepad, full history, and CSV export."],
            ].map(([date, title, desc], i) => (
              <div key={i} style={{ padding: "8px 0", borderBottom: i < 8 ? `1px solid ${T.line}` : "none", fontSize: 13, lineHeight: 1.5 }}>
                <span className="mono" style={{ fontSize: 11, color: T.graphiteSoft }}>{date}</span>{" "}
                <span style={{ fontWeight: 700 }}>{title}</span><br />
                <span style={{ color: T.graphiteSoft, fontSize: 12 }}>{desc}</span>
              </div>
            ))}
          </div>
        </details>
      </Card>

      {/* Token settings — collapsed by default */}
      <Card>
        <details>
          <summary style={{ fontWeight: 700, fontSize: 13, color: T.graphite, cursor: "pointer" }}>
            Token Settings {hasToken ? "✓" : ""}
          </summary>
          <div style={{ marginTop: 10 }}>
            <label>GitHub personal access token</label>
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="github_pat_..."
              autoComplete="off"
            />
            <div style={{ fontSize: 12, color: T.graphiteSoft, marginTop: 8, lineHeight: 1.5 }}>
              <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer"
                style={{ color: T.red, fontWeight: 700 }}>
                Create a fine-grained token
              </a> with access limited to just
              the <code>{GH_OWNER}/{GH_REPO}</code> repo and <strong>"Contents: Read and write"</strong> permission. It's stored only
              in this browser (localStorage) and never leaves it except to call GitHub's API directly.
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button
                onClick={saveToken}
                style={{
                  flex: 1, padding: 11, borderRadius: 5, border: "none", background: T.red, color: T.cream,
                  fontFamily: "'Alfa Slab One', serif", fontSize: 13, letterSpacing: "0.04em", cursor: "pointer",
                }}
              >
                {saved ? "SAVED ✓" : "SAVE TOKEN"}
              </button>
              {hasToken && (
                <button
                  onClick={clearToken}
                  style={{
                    padding: 11, borderRadius: 5, border: `1.5px solid ${T.line}`, background: "transparent",
                    color: T.graphite, fontSize: 13, cursor: "pointer",
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </details>
      </Card>
    </div>
  );
}

function GameNightTracker() {
  const [tab, setTab] = React.useState("scorepad");
  const [additions, setAdditions] = React.useState([]);
  const [overrides, setOverrides] = React.useState({});
  const [customGames, setCustomGames] = React.useState([]);
  const [editing, setEditing] = React.useState(null);
  const [storageReady, setStorageReady] = React.useState(false);
  const [saveMsg, setSaveMsg] = React.useState("");
  const [showSync, setShowSync] = React.useState(false);

  const seedRows = React.useMemo(normalizeSeed, []);

  React.useEffect(() => {
    (async () => {
      let remote = { additions: [], overrides: {}, customGames: [] };
      try {
        remote = await ghFetchAdditions();
      } catch (e) {
        /* no published data yet, or offline — local cache below still applies */
      }

      let local = { additions: [], overrides: {}, customGames: [] };
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          local = Array.isArray(parsed)
            ? { additions: parsed, overrides: {}, customGames: [] }
            : { additions: parsed.additions || [], overrides: parsed.overrides || {}, customGames: parsed.customGames || [] };
        }
      } catch (e) {
        /* no local cache yet */
      }

      // Remote is the canonical source — it wins for entries that exist in
      // both. Local-only entries (not yet pushed) are preserved so nothing
      // is lost when offline or without a token.
      const remoteIds = new Set((remote.additions || []).map((r) => r.id));
      const localOnly = (local.additions || []).filter((r) => !remoteIds.has(r.id));
      setAdditions([...(remote.additions || []), ...localOnly]);
      setOverrides({ ...(local.overrides || {}), ...(remote.overrides || {}) });
      setCustomGames([...new Set([...(local.customGames || []), ...(remote.customGames || [])])]);
      setStorageReady(true);
    })();
  }, []);

  const all = React.useMemo(() => {
    const patchedSeed = seedRows
      .map((r) => (overrides[r.id] ? { ...r, ...overrides[r.id], edited: true } : r))
      .filter((r) => !r.__deleted);
    const merged = [...patchedSeed, ...additions];
    merged.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : seqOf(a) - seqOf(b)));
    return merged;
  }, [seedRows, additions, overrides]);

  const playerNames = React.useMemo(() => {
    const freq = {};
    SEED_PLAYERS.forEach((p) => (freq[p] = 0));
    all.forEach((r) => {
      r.players.forEach((p) => (freq[p] = (freq[p] || 0) + 1));
      r.winners.forEach((w) => {
        if (w !== "Win" && w !== "Loss" && !(w in freq)) freq[w] = 0;
      });
    });
    return Object.keys(freq).sort((a, b) => freq[b] - freq[a] || a.localeCompare(b));
  }, [all]);

  const gameNames = React.useMemo(() => {
    const s = new Set(SEED_GAMES);
    additions.forEach((r) => s.add(r.game));
    customGames.forEach((g) => s.add(g));
    return [...s].sort();
  }, [additions, customGames]);

  const years = React.useMemo(() => {
    const s = new Set(all.map((r) => r.date.slice(0, 4)));
    return [...s].sort().reverse();
  }, [all]);

  async function persist(patch, syncNote) {
    const add = patch.additions ?? additions;
    const ov = patch.overrides ?? overrides;
    const cg = patch.customGames ?? customGames;
    setAdditions(add);
    setOverrides(ov);
    setCustomGames(cg);
    const json = JSON.stringify({ additions: add, overrides: ov, customGames: cg }, null, 2);
    try {
      localStorage.setItem(STORAGE_KEY, json);
    } catch (e) {
      /* local cache is best-effort */
    }

    if (!localStorage.getItem(TOKEN_KEY)) {
      setSaveMsg("Saved on this device only — add a GitHub token in ⚙ to publish");
      logSync("save", "local only — " + (syncNote || `${add.length} additions`));
      return;
    }
    setSaveMsg("Publishing to GitHub…");
    try {
      const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
      const detail = syncNote || `${add.length} additions, ${Object.keys(ov).length} edits`;
      await ghPushAdditions(json, `Game log update — ${stamp}`);
      setSaveMsg("Published ✓ — live for everyone in about a minute");
      logSync("push", detail);
    } catch (e) {
      setSaveMsg("Saved on this device, but publishing failed: " + e.message);
      logSync("push-fail", e.message);
      return { ok: false, error: e.message };
    }
    return { ok: true };
  }

  async function pullFromGitHub() {
    const remote = await ghFetchAdditions();
    const remoteAdd = remote.additions || [];
    const remoteOv = remote.overrides || {};
    const remoteCg = remote.customGames || [];

    // Merge: remote is truth, but keep local-only additions not yet pushed
    const remoteIds = new Set(remoteAdd.map((r) => r.id));
    const localOnly = additions.filter((r) => !remoteIds.has(r.id));
    const merged = [...remoteAdd, ...localOnly];

    setAdditions(merged);
    setOverrides({ ...remoteOv, ...overrides });
    setCustomGames([...new Set([...remoteCg, ...customGames])]);

    const json = JSON.stringify({
      additions: merged,
      overrides: { ...remoteOv, ...overrides },
      customGames: [...new Set([...remoteCg, ...customGames])],
    }, null, 2);
    try { localStorage.setItem(STORAGE_KEY, json); } catch (e) { /* best-effort */ }
  }

  function startEdit(entry) {
    setEditing(entry);
    setTab("add");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `radial-gradient(circle at 50% 0%, ${T.felt}, ${T.feltDark} 80%)`,
        fontFamily: "'Public Sans', system-ui, sans-serif",
        color: T.cream,
        paddingBottom: 76,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Public+Sans:wght@400;600;700&family=IBM+Plex+Mono:wght@500&display=swap');
        .mono { font-family: 'IBM Plex Mono', monospace; }
        .display { font-family: 'Alfa Slab One', serif; }
        button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 2px solid ${T.red}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
        input, select, textarea {
          font-family: 'Public Sans', sans-serif; font-size: 14px; color: ${T.graphite};
          background: ${T.cream}; border: 1.5px solid ${T.line}; border-radius: 5px; padding: 9px 10px; width: 100%;
        }
        label { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${T.creamDim}; display: block; margin: 14px 0 6px; }
      `}</style>

      <header style={{ padding: "20px 16px 12px", textAlign: "center", position: "relative" }}>
        <button
          onClick={() => setShowSync((s) => !s)}
          title="Sync settings"
          style={{
            position: "absolute", top: 16, right: 12, background: "transparent", border: "none",
            color: T.creamDim, fontSize: 18, cursor: "pointer", padding: 6,
          }}
        >
          ⚙
        </button>
        <div className="display" style={{ fontSize: 26, lineHeight: 1.1, letterSpacing: "0.02em" }}>
          GAME NIGHT
        </div>
        <div className="mono" style={{ fontSize: 11, color: T.creamDim, marginTop: 4 }}>
          est. 2015 · {all.length} games logged
        </div>
      </header>

      <main style={{ maxWidth: 560, margin: "0 auto", padding: "0 12px" }}>
        {showSync && (
          <SyncSettings
            onClose={() => setShowSync(false)}
            onPull={pullFromGitHub}
            onPush={() => persist({}, "manual push")}
            additions={additions}
            overrides={overrides}
          />
        )}
        {tab === "scorepad" && <Scorepad all={all} years={years} playerNames={playerNames} />}
        {tab === "games" && (
          <GamesTab all={all} customGames={customGames} additions={additions} persist={persist} />
        )}
        {tab === "streaks" && <BraggingTab all={all} playerNames={playerNames} />}
        {tab === "history" && (
          <History all={all} additions={additions} overrides={overrides} persist={persist} onEdit={startEdit} />
        )}
        {tab === "add" && (
          <AddGame
            gameNames={gameNames}
            playerNames={playerNames}
            additions={additions}
            overrides={overrides}
            persist={persist}
            storageReady={storageReady}
            saveMsg={saveMsg}
            editing={editing}
            clearEditing={() => setEditing(null)}
            onSaved={() => setTab("history")}
          />
        )}
      </main>

      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          background: T.feltDark,
          borderTop: `1px solid rgba(244,238,220,0.15)`,
        }}
      >
        {[
          ["scorepad", "Scorepad"],
          ["games", "Games"],
          ["streaks", "Streaks"],
          ["history", "History"],
          ["add", "+ Add"],
        ].map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            style={{
              flex: 1,
              padding: "13px 2px 15px",
              background: "transparent",
              border: "none",
              borderTop: tab === k ? `3px solid ${T.red}` : "3px solid transparent",
              color: tab === k ? T.cream : "rgba(244,238,220,0.55)",
              fontFamily: "'Public Sans', sans-serif",
              fontWeight: 700,
              fontSize: 11,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}

function computeBoard(rows) {
  const stats = {};
  rows.forEach((r) => {
    r.players.forEach((p) => {
      stats[p] = stats[p] || { wins: 0, played: 0, winList: [] };
      stats[p].played++;
    });
    r.winners.forEach((w) => {
      if (w === "Win" || w === "Loss") return;
      stats[w] = stats[w] || { wins: 0, played: 0, winList: [] };
      stats[w].wins++;
      stats[w].winList.push(r.game);
    });
  });
  return Object.entries(stats)
    .map(([name, s]) => ({ name, ...s, pct: s.played ? s.wins / s.played : 0 }))
    .sort((a, b) => b.wins - a.wins || b.pct - a.pct);
}

function currentStreak(rows) {
  const comp = rows.filter((r) => r.winners.length && r.winners[0] !== "Win" && r.winners[0] !== "Loss");
  if (!comp.length) return null;
  const last = comp[comp.length - 1].winners[0];
  let n = 0;
  for (let i = comp.length - 1; i >= 0; i--) {
    if (comp[i].winners.includes(last)) n++;
    else break;
  }
  return n >= 2 ? { name: last, n } : null;
}

function longestStreak(rows) {
  const comp = rows.filter((r) => r.winners.length && r.winners[0] !== "Win" && r.winners[0] !== "Loss");
  let curName = null, curN = 0, bestName = null, bestN = 0;
  comp.forEach((r) => {
    if (curName && r.winners.includes(curName)) curN++;
    else {
      curName = r.winners[0];
      curN = 1;
    }
    if (curN > bestN) {
      bestN = curN;
      bestName = curName;
    }
  });
  return bestN >= 2 ? { name: bestName, n: bestN } : null;
}

function currentStreaksByPlayer(rows) {
  const comp = rows.filter((r) => r.winners.length && r.winners[0] !== "Win" && r.winners[0] !== "Loss");
  const names = new Set();
  comp.forEach((r) => r.winners.forEach((w) => names.add(w)));
  const out = [];
  names.forEach((name) => {
    let n = 0;
    for (let i = comp.length - 1; i >= 0; i--) {
      if (comp[i].winners.includes(name)) n++;
      else break;
    }
    if (n >= 2) out.push({ name, n });
  });
  return out.sort((a, b) => b.n - a.n);
}

function droughts(rows, playerNames) {
  const comp = rows.filter((r) => r.winners.length && r.winners[0] !== "Win" && r.winners[0] !== "Loss");
  return playerNames
    .map((name) => {
      let n = 0;
      for (let i = comp.length - 1; i >= 0; i--) {
        if (!comp[i].players.includes(name)) continue;
        if (comp[i].winners.includes(name)) break;
        n++;
      }
      return { name, n };
    })
    .filter((d) => d.n > 0)
    .sort((a, b) => b.n - a.n);
}

function attendanceBoard(rows, playerNames) {
  return playerNames
    .map((name) => ({ name, n: rows.filter((r) => r.players.includes(name)).length }))
    .filter((a) => a.n > 0)
    .sort((a, b) => b.n - a.n);
}

function computeBelts(all) {
  const lastPlay = {};
  all.forEach((r) => {
    if (COOP_GAMES.has(r.game)) return;
    const prev = lastPlay[r.game];
    if (!prev || r.date > prev.date || (r.date === prev.date && seqOf(r) > seqOf(prev))) {
      lastPlay[r.game] = r;
    }
  });
  const belts = {};
  Object.entries(lastPlay).forEach(([game, r]) => {
    r.winners.forEach((w) => {
      if (w === "Win" || w === "Loss") return;
      belts[w] = belts[w] || [];
      belts[w].push(game);
    });
  });
  return belts;
}

function lastGameWinner(rows) {
  for (let i = rows.length - 1; i >= 0; i--) {
    const winners = rows[i].winners.filter((w) => w !== "Win" && w !== "Loss");
    if (winners.length) return { names: winners, game: rows[i].game, date: rows[i].date };
  }
  return null;
}

function Scorepad({ all, years }) {
  const [year, setYear] = React.useState(years[0] || "all");
  const rows = year === "all" ? all : all.filter((r) => r.date.startsWith(year));
  const board = computeBoard(rows).filter((b) => b.played > 0);
  const maxWins = board.length ? board[0].wins : 0;
  const useTally = maxWins <= 30;
  const streak = currentStreak(all);
  const periodBest = longestStreak(rows);
  const coopW = rows.filter((r) => r.winners.includes("Win")).length;
  const coopL = rows.filter((r) => r.winners.includes("Loss")).length;

  const allTimeChampName = React.useMemo(() => {
    const b = computeBoard(all).filter((x) => x.played > 0)[0];
    return b ? b.name : null;
  }, [all]);
  const champ = React.useMemo(() => lastGameWinner(all), [all]);

  // Stable color map: games ranked by all-time wins, top 10 get colors
  const colorFor = React.useMemo(() => {
    const totals = {};
    all.forEach((r) =>
      r.winners.forEach((w) => {
        if (w !== "Win" && w !== "Loss") totals[r.game] = (totals[r.game] || 0) + 1;
      })
    );
    const ranked = Object.keys(totals).sort((a, b) => totals[b] - totals[a]);
    const map = {};
    ranked.slice(0, GAME_PALETTE.length).forEach((g, i) => (map[g] = GAME_PALETTE[i]));
    return (g) => map[g] || OTHER_COLOR;
  }, [all]);

  const legendGames = React.useMemo(() => {
    const inView = {};
    board.forEach((b) => b.winList.forEach((g) => (inView[g] = (inView[g] || 0) + 1)));
    const named = Object.keys(inView)
      .filter((g) => colorFor(g) !== OTHER_COLOR)
      .sort((a, b) => inView[b] - inView[a]);
    const hasOther = Object.keys(inView).some((g) => colorFor(g) === OTHER_COLOR);
    return { named, hasOther };
  }, [board, colorFor]);

  return (
    <div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "6px 0 14px", justifyContent: "center" }}>
        <Chip small active={year === "all"} onClick={() => setYear("all")}>All-time</Chip>
        {years.slice(0, 6).map((y) => (
          <Chip small key={y} active={year === y} onClick={() => setYear(y)}>{y}</Chip>
        ))}
      </div>

      {streak && (
        <div className="mono" style={{ textAlign: "center", fontSize: 12, color: T.creamDim, marginBottom: 4 }}>
          🔥 {streak.name} has won {streak.n} straight
        </div>
      )}
      {periodBest && (
        <div className="mono" style={{ textAlign: "center", fontSize: 12, color: T.creamDim, marginBottom: 12 }}>
          🏆 Longest streak {year === "all" ? "all-time" : `in ${year}`}: {periodBest.name}, {periodBest.n} straight
        </div>
      )}

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
          <div className="display" style={{ fontSize: 15, color: T.red }}>
            {year === "all" ? "ALL-TIME" : year} SCOREPAD
          </div>
          <a
            href="https://railbaron-tracker.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            title="Open Rail Baron / Boxcars Tracker"
            style={{ fontSize: 18, textDecoration: "none" }}
          >
            🚂
          </a>
        </div>
        {board.length === 0 && <div style={{ fontSize: 14 }}>No games logged for {year} yet.</div>}
        {board.map((b, i) => (
          <div key={b.name} style={{ padding: "9px 0", borderBottom: i < board.length - 1 ? `1px solid ${T.line}` : "none" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>
                {b.name}
                {b.name === allTimeChampName && <span title="All-time champ" style={{ marginLeft: 5 }}>👑</span>}
                {champ && champ.names.includes(b.name) && (
                  <span title={`Current champ — won the last game (${champ.game}, ${champ.date})`} style={{ marginLeft: 5 }}>
                    🥋
                  </span>
                )}
              </span>
              <span className="mono" style={{ fontSize: 12, color: T.graphiteSoft }}>
                {b.wins}W / {b.played}G · {(b.pct * 100).toFixed(0)}%
              </span>
            </div>
            <div style={{ marginTop: 5 }}>
              {useTally ? (
                <TallyMarks games={b.winList} colorFor={colorFor} />
              ) : (
                <StackBar winList={b.winList} max={maxWins} colorFor={colorFor} />
              )}
            </div>
          </div>
        ))}
        {(legendGames.named.length > 0 || legendGames.hasOther) && (
          <div style={{ marginTop: 14, paddingTop: 10, borderTop: `1px dashed ${T.line}`, display: "flex", flexWrap: "wrap", gap: "5px 12px" }}>
            {legendGames.named.map((g) => (
              <span key={g} style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, color: T.graphiteSoft }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: colorFor(g), display: "inline-block" }} />
                {g}
              </span>
            ))}
            {legendGames.hasOther && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, color: T.graphiteSoft }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: OTHER_COLOR, display: "inline-block" }} />
                everything else
              </span>
            )}
          </div>
        )}
      </Card>

      {(coopW > 0 || coopL > 0) && (
        <Card style={{ marginTop: 12 }}>
          <div className="display" style={{ fontSize: 13, color: T.red, marginBottom: 6 }}>CO-OP RECORD</div>
          <span className="mono" style={{ fontSize: 14 }}>
            {coopW} wins · {coopL} losses vs the board
          </span>
        </Card>
      )}
    </div>
  );
}

function GamesTab({ all, customGames, additions, persist }) {
  const [selected, setSelected] = React.useState(null);
  const [newGame, setNewGame] = React.useState("");
  const [err, setErr] = React.useState("");
  const byGame = {};
  all.forEach((r) => {
    byGame[r.game] = byGame[r.game] || { n: 0, last: "", wins: {} };
    const g = byGame[r.game];
    g.n++;
    if (r.date > g.last) g.last = r.date;
    r.winners.forEach((w) => {
      if (w === "Win" || w === "Loss") return;
      g.wins[w] = (g.wins[w] || 0) + 1;
    });
  });
  customGames.forEach((name) => {
    if (!byGame[name]) byGame[name] = { n: 0, last: "", wins: {} };
  });
  const list = Object.entries(byGame)
    .map(([name, g]) => {
      const champ = Object.entries(g.wins).sort((a, b) => b[1] - a[1])[0];
      return { name, ...g, champ };
    })
    .sort((a, b) => b.n - a.n);

  const allNames = new Set([...SEED_GAMES, ...additions.map((r) => r.game), ...customGames]);

  async function addGame() {
    const name = newGame.trim();
    if (!name) return;
    if (allNames.has(name)) return setErr("That game's already on the shelf.");
    setErr("");
    await persist({ customGames: [...customGames, name] });
    setNewGame("");
  }

  return (
    <Card>
      <div className="display" style={{ fontSize: 15, marginBottom: 12, color: T.red }}>THE SHELF</div>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <input
          value={newGame}
          onChange={(e) => setNewGame(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addGame()}
          placeholder="Add a new game to the shelf…"
          style={{ margin: 0 }}
        />
        <button
          onClick={addGame}
          style={{
            padding: "0 16px", borderRadius: 5, border: "none", background: T.red, color: T.cream,
            fontFamily: "'Alfa Slab One', serif", fontSize: 13, cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>
      {err && <div style={{ color: T.red, fontSize: 12, marginBottom: 10 }}>{err}</div>}

      {list.map((g, i) => (
        <div key={g.name} style={{ borderBottom: i < list.length - 1 ? `1px solid ${T.line}` : "none" }}>
          <div
            onClick={() => setSelected(selected === g.name ? null : g.name)}
            style={{ padding: "9px 0", cursor: "pointer" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>{g.name}</span>
              <span className="mono" style={{ fontSize: 12 }}>{g.n}×</span>
            </div>
            <div className="mono" style={{ fontSize: 11, color: T.graphiteSoft, marginTop: 2 }}>
              {g.n === 0 ? "never played" : `last ${g.last}${g.champ ? ` · ${g.champ[0]} leads (${g.champ[1]}W)` : " · co-op"}`}
            </div>
          </div>
          {selected === g.name && <GameDetail name={g.name} all={all} />}
        </div>
      ))}
    </Card>
  );
}

const EXTERNAL_TRACKERS = {
  "Rail Baron": "https://railbaron-tracker.pages.dev/",
  "Iron Meridian Europe": "https://railbaron-tracker.pages.dev/",
  "Iron Meridian World 1938": "https://railbaron-tracker.pages.dev/",
  "Iron Meridian World 1913": "https://railbaron-tracker.pages.dev/",
};

function GameDetail({ name, all }) {
  const rows = all.filter((r) => r.game === name);
  const sorted = [...rows].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : seqOf(b) - seqOf(a)));
  const isCoop = COOP_GAMES.has(name);
  const belt = !isCoop && sorted[0] ? sorted[0].winners.filter((w) => w !== "Win" && w !== "Loss") : [];

  const board = computeBoard(rows).filter((b) => b.played > 0);
  const trackerUrl = EXTERNAL_TRACKERS[name];

  return (
    <div style={{ padding: "0 0 12px", marginTop: -4 }}>
      {trackerUrl && (
        <a
          href={trackerUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block", marginBottom: 10, padding: "7px 12px", borderRadius: 5,
            background: T.red, color: T.cream, fontSize: 12, fontWeight: 700, textDecoration: "none",
          }}
        >
          🚂 Open {name} Tracker →
        </a>
      )}
      {belt.length > 0 && (
        <div className="mono" style={{ fontSize: 12, color: T.graphiteSoft, marginBottom: 8 }}>
          🥇 Belt holder: {belt.join(", ")} (won {sorted[0].date})
        </div>
      )}
      {!isCoop && board.length > 0 && (
        <div style={{ marginBottom: 10 }}>
          {board.map((b) => (
            <div key={b.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "3px 0" }}>
              <span>{b.name}</span>
              <span className="mono" style={{ color: T.graphiteSoft }}>
                {b.wins}W / {b.played}G · {(b.pct * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      )}
      {sorted.length > 0 && (
        <>
          <div style={{ fontSize: 11, color: T.graphiteSoft, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
            Recent plays
          </div>
          {sorted.slice(0, 5).map((r) => (
            <div key={r.id} className="mono" style={{ fontSize: 11, color: T.graphiteSoft, padding: "2px 0" }}>
              {r.date} — {r.winners.join(", ")}
            </div>
          ))}
        </>
      )}
      {sorted.length === 0 && (
        <div style={{ fontSize: 12, color: T.graphiteSoft }}>Not played yet — log it from the +Add tab.</div>
      )}
    </div>
  );
}

function toCsv(rows) {
  const esc = (s) => '"' + String(s ?? "").replace(/"/g, '""') + '"';
  const lines = rows.map((r) =>
    [r.date, r.game, r.winners.join(", "), r.players.join(", "), r.notes].map(esc).join(",")
  );
  return "Date,Game,Winners,Players,Notes\n" + lines.join("\n");
}

function History({ all, additions, overrides, persist, onEdit }) {
  const [shown, setShown] = React.useState(30);
  const [csv, setCsv] = React.useState(null);
  const [copied, setCopied] = React.useState(false);
  const taRef = React.useRef(null);
  const rows = [...all].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : seqOf(b) - seqOf(a)));

  const editedSeedRows = all.filter((r) => r.seed && r.edited);
  const pendingCount = additions.length + editedSeedRows.length;

  async function remove(r) {
    if (r.seed) {
      await persist({ overrides: { ...overrides, [r.id]: { ...(overrides[r.id] || {}), __deleted: true } } });
    } else {
      await persist({ additions: additions.filter((x) => x.id !== r.id) });
    }
  }

  // Swap two rows within the same night by exchanging their seq values
  async function swapOrder(idx) {
    const a = rows[idx];
    const b = rows[idx + 1];
    if (!a || !b || a.date !== b.date) return;
    const seqA = seqOf(a);
    const seqB = seqOf(b);
    const newOv = { ...overrides };
    const newAdd = [...additions];
    // Apply new seq to each row via override (seed) or direct mutation (addition)
    [
      [a, seqB],
      [b, seqA],
    ].forEach(([r, newSeq]) => {
      if (r.seed) {
        newOv[r.id] = { ...(newOv[r.id] || {}), seq: newSeq };
      } else {
        const i = newAdd.findIndex((x) => x.id === r.id);
        if (i >= 0) newAdd[i] = { ...newAdd[i], seq: newSeq };
      }
    });
    await persist({ additions: newAdd, overrides: newOv });
  }

  function openCsv(which) {
    const data =
      which === "new"
        ? [...additions, ...editedSeedRows].sort((a, b) => (a.date < b.date ? -1 : 1))
        : rows.slice().reverse();
    setCsv({ title: which === "new" ? "New & edited entries" : "Full log", text: toCsv(data) });
    setCopied(false);
  }

  async function copyCsv() {
    try {
      await navigator.clipboard.writeText(csv.text);
      setCopied(true);
    } catch (e) {
      if (taRef.current) {
        taRef.current.focus();
        taRef.current.select();
        try {
          document.execCommand("copy");
          setCopied(true);
        } catch (e2) {
          /* user can long-press select */
        }
      }
    }
  }

  return (
    <div>
      <Card style={{ marginBottom: 12 }}>
        <div className="display" style={{ fontSize: 13, color: T.red, marginBottom: 8 }}>EXPORT</div>
        <div style={{ fontSize: 12, color: T.graphiteSoft, marginBottom: 10 }}>
          {pendingCount
            ? `${pendingCount} change${pendingCount === 1 ? "" : "s"} (new or edited) not yet in your spreadsheet.`
            : "Nothing new to export yet — games you add or edit here will queue up for the spreadsheet."}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => openCsv("new")}
            disabled={!pendingCount}
            style={{
              flex: 1, padding: 10, borderRadius: 5, border: "none",
              background: pendingCount ? T.red : T.line, color: T.cream,
              fontWeight: 700, fontSize: 13, cursor: pendingCount ? "pointer" : "default",
            }}
          >
            New & edited (CSV)
          </button>
          <button
            onClick={() => openCsv("all")}
            style={{
              flex: 1, padding: 10, borderRadius: 5, border: `1.5px solid ${T.line}`,
              background: "transparent", color: T.graphite, fontWeight: 700, fontSize: 13, cursor: "pointer",
            }}
          >
            Full log (CSV)
          </button>
        </div>
        {csv && (
          <div style={{ marginTop: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontWeight: 700, fontSize: 12 }}>{csv.title}</span>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={copyCsv} style={{ border: "none", background: "transparent", color: T.red, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
                  {copied ? "✓ copied" : "copy"}
                </button>
                <button onClick={() => setCsv(null)} style={{ border: "none", background: "transparent", color: T.graphiteSoft, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
                  close
                </button>
              </div>
            </div>
            <textarea
              ref={taRef}
              readOnly
              value={csv.text}
              rows={6}
              style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}
              onFocus={(e) => e.target.select()}
            />
            <div style={{ fontSize: 11, color: T.graphiteSoft, marginTop: 4 }}>
              Copy, then paste into the Game Log sheet (columns match).
            </div>
          </div>
        )}
      </Card>
      <Card>
        <div className="display" style={{ fontSize: 15, marginBottom: 12, color: T.red }}>THE LOG</div>
        {rows.slice(0, shown).map((r, i) => {
          // Display is newest-first, so "move up" = move earlier in display = swap with i-1 (higher seq)
          // "move down" = swap with i+1 (lower seq / earlier in the night)
          const canUp = i > 0 && rows[i - 1].date === r.date;
          const canDown = i < rows.length - 1 && rows[i + 1].date === r.date;
          const hasSibling = canUp || canDown;
          return (
          <div key={r.id} style={{ padding: "8px 0", borderBottom: `1px solid ${T.line}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                {hasSibling && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 0, flexShrink: 0 }}>
                    <button
                      onClick={() => swapOrder(i - 1)}
                      disabled={!canUp}
                      aria-label="Move up"
                      style={{
                        border: "none", background: "transparent", cursor: canUp ? "pointer" : "default",
                        color: canUp ? T.graphiteSoft : T.line, fontSize: 11, lineHeight: 1, padding: "2px 4px",
                      }}
                    >▲</button>
                    <button
                      onClick={() => swapOrder(i)}
                      disabled={!canDown}
                      aria-label="Move down"
                      style={{
                        border: "none", background: "transparent", cursor: canDown ? "pointer" : "default",
                        color: canDown ? T.graphiteSoft : T.line, fontSize: 11, lineHeight: 1, padding: "2px 4px",
                      }}
                    >▼</button>
                  </div>
                )}
                <div>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{r.game}</span>
                  <span className="mono" style={{ fontSize: 11, color: T.graphiteSoft, marginLeft: 8 }}>
                    {r.date}
                    {r.edited && " · edited"}
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
                <button
                  onClick={() => onEdit(r)}
                  style={{ border: "none", background: "transparent", color: T.graphite, cursor: "pointer", fontSize: 12, fontWeight: 700 }}
                >
                  edit
                </button>
                <button
                  onClick={() => remove(r)}
                  style={{ border: "none", background: "transparent", color: T.red, cursor: "pointer", fontSize: 12, fontWeight: 700 }}
                >
                  delete
                </button>
              </div>
            </div>
            <div style={{ fontSize: 13, marginTop: 2 }}>
              🏆 {r.winners.join(", ") || "—"}
              {r.players.length > 0 && (
                <span style={{ color: T.graphiteSoft }}> · table: {r.players.join(", ")}</span>
              )}
            </div>
            {r.notes && <div style={{ fontSize: 12, fontStyle: "italic", color: T.graphiteSoft, marginTop: 2 }}>{r.notes}</div>}
          </div>
          );
        })}
        {shown < rows.length && (
          <button
            onClick={() => setShown(shown + 50)}
            style={{
              marginTop: 12, width: "100%", padding: 10, borderRadius: 5, border: `1.5px solid ${T.line}`,
              background: "transparent", color: T.graphite, fontWeight: 700, cursor: "pointer",
            }}
          >
            Show older games ({rows.length - shown} more)
          </button>
        )}
      </Card>
    </div>
  );
}

function StatRow({ emoji, name, detail }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "6px 0" }}>
      <span style={{ fontSize: 14 }}>{emoji} {name}</span>
      <span className="mono" style={{ fontSize: 12, color: T.graphiteSoft }}>{detail}</span>
    </div>
  );
}

function BraggingTab({ all, playerNames }) {
  const active = currentStreaksByPlayer(all);
  const record = longestStreak(all);
  const cold = droughts(all, playerNames);
  const attendance = attendanceBoard(all, playerNames);
  const belts = computeBelts(all);
  const beltEntries = Object.entries(belts).sort((a, b) => b[1].length - a[1].length);

  return (
    <div>
      <Card>
        <div className="display" style={{ fontSize: 15, marginBottom: 10, color: T.red }}>ACTIVE STREAKS</div>
        {active.length === 0 && <div style={{ fontSize: 13, color: T.graphiteSoft }}>Nobody's on a streak right now.</div>}
        {active.map((s) => (
          <StatRow key={s.name} emoji="🔥" name={s.name} detail={`${s.n} straight`} />
        ))}
      </Card>

      {record && (
        <Card style={{ marginTop: 12 }}>
          <div className="display" style={{ fontSize: 15, marginBottom: 10, color: T.red }}>ALL-TIME RECORD STREAK</div>
          <StatRow emoji="🏆" name={record.name} detail={`${record.n} straight`} />
        </Card>
      )}

      {beltEntries.length > 0 && (
        <Card style={{ marginTop: 12 }}>
          <div className="display" style={{ fontSize: 15, marginBottom: 10, color: T.red }}>BELT HOLDERS</div>
          {beltEntries.map(([name, games]) => (
            <StatRow key={name} emoji="🥇" name={name} detail={games.join(", ")} />
          ))}
        </Card>
      )}

      {cold.length > 0 && (
        <Card style={{ marginTop: 12 }}>
          <div className="display" style={{ fontSize: 15, marginBottom: 10, color: T.red }}>LONGEST DROUGHTS</div>
          {cold.slice(0, 6).map((d) => (
            <StatRow key={d.name} emoji="🥶" name={d.name} detail={`${d.n} games since a win`} />
          ))}
        </Card>
      )}

      {attendance.length > 0 && (
        <Card style={{ marginTop: 12 }}>
          <div className="display" style={{ fontSize: 15, marginBottom: 10, color: T.red }}>MOST NIGHTS ATTENDED</div>
          {attendance.slice(0, 6).map((a) => (
            <StatRow key={a.name} emoji="🎲" name={a.name} detail={`${a.n} games`} />
          ))}
        </Card>
      )}
    </div>
  );
}

function AddGame({ gameNames, playerNames, additions, overrides, persist, storageReady, saveMsg, editing, clearEditing, onSaved }) {
  const tonight = gameNightDate();
  const [date, setDate] = React.useState(tonight);
  const [game, setGame] = React.useState("");
  const [newGame, setNewGame] = React.useState("");
  const [winners, setWinners] = React.useState([]);
  const [players, setPlayers] = React.useState([]);
  const [newPlayer, setNewPlayer] = React.useState("");
  const [extraPlayers, setExtraPlayers] = React.useState([]);
  const [coop, setCoop] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [err, setErr] = React.useState("");

  React.useEffect(() => {
    if (!editing) return;
    setDate(editing.date);
    const w = editing.winners[0];
    const isCoopEntry = w === "Win" || w === "Loss";
    setGame(gameNames.includes(editing.game) ? editing.game : "__new__");
    setNewGame(gameNames.includes(editing.game) ? "" : editing.game);
    setWinners(isCoopEntry ? [] : editing.winners);
    setCoop(isCoopEntry ? w : "");
    setPlayers(editing.players);
    setExtraPlayers(editing.players.filter((x) => !playerNames.includes(x)));
    setNotes(editing.notes || "");
    setErr("");
  }, [editing]);

  const roster = [...playerNames, ...extraPlayers];
  const chosenGame = game === "__new__" ? newGame.trim() : game;
  const isCoop = COOP_GAMES.has(chosenGame);

  function togglePlayer(p) {
    setPlayers((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));
    setWinners((prev) => prev.filter((w) => w !== p || !players.includes(p)));
  }
  function toggleWinner(p) {
    setWinners((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));
    setPlayers((prev) => (prev.includes(p) ? prev : [...prev, p]));
  }

  async function save() {
    setErr("");
    if (!chosenGame) return setErr("Pick a game.");
    if (!isCoop && winners.length === 0) return setErr("Mark at least one winner.");
    if (isCoop && !coop) return setErr("Did the table win or lose?");
    if (players.length === 0) return setErr("Who was at the table?");
    const fields = {
      date,
      game: chosenGame,
      winners: isCoop ? [coop] : winners,
      players,
      notes: notes.trim(),
    };
    if (editing && editing.seed) {
      await persist({ overrides: { ...overrides, [editing.id]: fields } });
    } else if (editing) {
      await persist({ additions: additions.map((r) => (r.id === editing.id ? { ...r, ...fields } : r)) });
    } else {
      await persist({ additions: [...additions, { id: "add-" + Date.now(), seq: Date.now(), ...fields }] });
    }
    if (editing) clearEditing();
    setGame(""); setNewGame(""); setWinners([]); setPlayers([]); setCoop(""); setNotes("");
    onSaved();
  }

  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div className="display" style={{ fontSize: 15, color: T.red }}>{editing ? "EDIT ENTRY" : "LOG A GAME"}</div>
        {editing && (
          <button
            onClick={() => { clearEditing(); setGame(""); setNewGame(""); setWinners([]); setPlayers([]); setCoop(""); setNotes(""); setDate(tonight); }}
            style={{ border: "none", background: "transparent", color: T.graphiteSoft, fontWeight: 700, fontSize: 12, cursor: "pointer" }}
          >
            cancel
          </button>
        )}
      </div>
      {!storageReady && <div style={{ fontSize: 12, marginTop: 6 }}>Loading saved games…</div>}

      <label style={{ color: T.graphiteSoft }}>Date</label>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      {new Date().getHours() < GAME_NIGHT_CUTOFF_HOUR && (
        <div className="mono" style={{ fontSize: 11, color: T.creamDim, marginTop: 4, opacity: 0.8 }}>
          🌙 After midnight — date set to tonight's session ({new Date(date + "T12:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })})
        </div>
      )}

      <label style={{ color: T.graphiteSoft }}>Game</label>
      <select value={game} onChange={(e) => setGame(e.target.value)}>
        <option value="">— pick a game —</option>
        {gameNames.map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
        <option value="__new__">+ New game…</option>
      </select>
      {game === "__new__" && (
        <input
          style={{ marginTop: 8 }}
          placeholder="Name of the new game"
          value={newGame}
          onChange={(e) => setNewGame(e.target.value)}
        />
      )}

      <label style={{ color: T.graphiteSoft }}>At the table</label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {roster.map((p) => (
          <Chip key={p} small active={players.includes(p)} onClick={() => togglePlayer(p)}>{p}</Chip>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <input placeholder="Add a new player" value={newPlayer} onChange={(e) => setNewPlayer(e.target.value)} />
        <button
          onClick={() => {
            const p = newPlayer.trim();
            if (p && !roster.includes(p)) {
              setExtraPlayers([...extraPlayers, p]);
              setPlayers([...players, p]);
            }
            setNewPlayer("");
          }}
          style={{ border: `1.5px solid ${T.line}`, borderRadius: 5, background: "transparent", color: T.graphite, padding: "0 14px", fontWeight: 700, cursor: "pointer" }}
        >
          Add
        </button>
      </div>

      {isCoop ? (
        <>
          <label style={{ color: T.graphiteSoft }}>Result vs the board</label>
          <div style={{ display: "flex", gap: 6 }}>
            <Chip active={coop === "Win"} onClick={() => setCoop("Win")}>Table won</Chip>
            <Chip active={coop === "Loss"} onClick={() => setCoop("Loss")}>Table lost</Chip>
          </div>
        </>
      ) : (
        <>
          <label style={{ color: T.graphiteSoft }}>Winner(s)</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {(players.length ? players : roster).map((p) => (
              <Chip key={p} small active={winners.includes(p)} onClick={() => toggleWinner(p)}>{p}</Chip>
            ))}
          </div>
        </>
      )}

      <label style={{ color: T.graphiteSoft }}>Notes (optional)</label>
      <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="House rules, drama, birthdays…" />

      {err && <div style={{ color: T.red, fontWeight: 700, fontSize: 13, marginTop: 10 }}>{err}</div>}
      {saveMsg && <div style={{ color: T.red, fontSize: 12, marginTop: 6 }}>{saveMsg}</div>}

      <button
        onClick={save}
        style={{
          marginTop: 16, width: "100%", padding: 13, borderRadius: 5, border: "none",
          background: T.red, color: T.cream, fontFamily: "'Alfa Slab One', serif", fontSize: 15,
          letterSpacing: "0.04em", cursor: "pointer", boxShadow: "0 2px 0 rgba(0,0,0,0.35)",
        }}
      >
        {editing ? "SAVE CHANGES" : "SAVE TO THE LOG"}
      </button>
    </Card>
  );
}
