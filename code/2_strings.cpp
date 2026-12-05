
#include <iostream>
#include <string>
#include <cctype>
using namespace std;

// Matnni Vijener usulida shifrlash yoki deshifrlash
string vigenere(string matn, string kalit, bool shifrlash) {
    string natija = "";
    int j = 0;

    for (int i = 0; i < matn.length(); i++) {
        char belgi = matn[i];

        // Faqat lotin harflarini o'zgartiramiz
        if (belgi >= 'A' && belgi <= 'Z') {
            int matnQiymati = belgi - 'A';
            int kalitQiymati = kalit[j % kalit.length()] - 'A';

            int yangiQiymat;

            if (shifrlash) {
                yangiQiymat = (matnQiymati + kalitQiymati) % 26;
            } else {
                yangiQiymat = (matnQiymati - kalitQiymati + 26) % 26;
            }

            natija += char(yangiQiymat + 'A');
            j++;
        }
        else if (belgi >= 'a' && belgi <= 'z') {
            int matnQiymati = belgi - 'a';
            int kalitQiymati = kalit[j % kalit.length()] - 'A';

            int yangiQiymat;

            if (shifrlash) {
                yangiQiymat = (matnQiymati + kalitQiymati) % 26;
            } else {
                yangiQiymat = (matnQiymati - kalitQiymati + 26) % 26;
            }

            natija += char(yangiQiymat + 'a');
            j++;
        }
        else {
            // Bo'sh joy va tinish belgilarini o'zgarishsiz qoldiramiz
            natija += belgi;
        }
    }

    return natija;
}

int main() {
    string matn;
    string kalit = "DASTUR";

    cout << "Matnni kiriting: ";
    getline(cin, matn);

    // Matnni shifrlash
    string shifrlangan = vigenere(matn, kalit, true);

    // Shifrlangan matnni deshifrlash
    string deshifrlangan = vigenere(shifrlangan, kalit, false);

    cout << "\nKalit: " << kalit << endl;
    cout << "Asl matn: " << matn << endl;
    cout << "Shifrlangan matn: " << shifrlangan << endl;
    cout << "Deshifrlangan matn: " << deshifrlangan << endl;

    // Asl matn bilan taqqoslash
    if (matn == deshifrlangan) {
        cout << "Natija: Matnlar bir xil!" << endl;
    } else {
        cout << "Natija: Matnlar bir xil emas!" << endl;
    }

    return 0;
}
