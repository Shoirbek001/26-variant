
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;

    cout << "Qatorlar sonini kiriting: ";
    cin >> n;

    cout << "Ustunlar sonini kiriting: ";
    cin >> m;

    if (n <= 0 || m <= 0) {
        cout << "Maydon o'lchami musbat bo'lishi kerak!";
        return 0;
    }

    vector<vector<char>> maydon(n, vector<char>(m));

    cout << "\nMaydon elementlarini kiriting (* yoki .):\n";

    // Maydonni kiritish
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            cin >> maydon[i][j];

            if (maydon[i][j] != '*' && maydon[i][j] != '.') {
                cout << "Xato: faqat * yoki . kiriting!";
                return 0;
            }
        }
    }

    cout << "\nNatijaviy maydon:\n";

    // Har bir katakni tekshirish
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {

            if (maydon[i][j] == '*') {
                cout << "* ";
            }
            else {
                int minalar = 0;

                // Atrofdagi 8 ta qo'shni katakni tekshirish
                for (int di = -1; di <= 1; di++) {
                    for (int dj = -1; dj <= 1; dj++) {

                        int yangiI = i + di;
                        int yangiJ = j + dj;

                        // Maydon chegarasidan chiqmaslik
                        if (yangiI >= 0 && yangiI < n &&
                            yangiJ >= 0 && yangiJ < m) {

                            if (maydon[yangiI][yangiJ] == '*') {
                                minalar++;
                            }
                        }
                    }
                }

                cout << minalar << " ";
            }
        }

        cout << endl;
    }

    return 0;
}
