
#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

// Belgini son qiymatiga aylantirish
int qiymat(char belgi) {
    if (belgi >= '0' && belgi <= '9')
        return belgi - '0';

    if (belgi >= 'A' && belgi <= 'F')
        return belgi - 'A' + 10;

    if (belgi >= 'a' && belgi <= 'f')
        return belgi - 'a' + 10;

    return -1;
}

// Sonni boshqa sanoq sistemasiga o'tkazish
string convert(string son_satr, int asos_dan, int asos_ga) {

    // Avval sonni o'nlik sanoq sistemasiga o'tkazamiz
    long long onlik = 0;

    for (char belgi : son_satr) {
        int raqam = qiymat(belgi);

        if (raqam < 0 || raqam >= asos_dan)
            return "Xato: son yoki sanoq sistemasi noto'g'ri!";

        onlik = onlik * asos_dan + raqam;
    }

    // O'nlik sonni yangi asosga o'tkazamiz
    if (onlik == 0)
        return "0";

    string natija = "";
    string belgilar = "0123456789ABCDEF";

    while (onlik > 0) {
        int qoldiq = onlik % asos_ga;
        natija += belgilar[qoldiq];
        onlik /= asos_ga;
    }

    reverse(natija.begin(), natija.end());

    return natija;
}

int main() {
    string son;
    int asos_dan, asos_ga;

    cout << "Sonni kiriting: ";
    cin >> son;

    cout << "Boshlang'ich sanoq sistemasini kiriting (2-16): ";
    cin >> asos_dan;

    cout << "Yangi sanoq sistemasini kiriting (2-16): ";
    cin >> asos_ga;

    if (asos_dan < 2 || asos_dan > 16 ||
        asos_ga < 2 || asos_ga > 16) {
        cout << "Xato: asos 2 dan 16 gacha bo'lishi kerak!";
        return 0;
    }

    cout << "\nNatija: "
         << convert(son, asos_dan, asos_ga) << endl;

    return 0;
}
