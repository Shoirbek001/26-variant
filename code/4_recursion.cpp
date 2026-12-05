
#include <iostream>
#include <string>
using namespace std;

// Barcha to'g'ri qavs ketma-ketliklarini yaratish
void qavsYarat(string natija, int ochiq, int yopiq, int n) {

    // Kerakli uzunlikka yetgan bo'lsa, natijani chiqaramiz
    if (natija.length() == 2 * n) {
        cout << natija << endl;
        return;
    }

    // Ochiq qavslar soni n dan kam bo'lsa, '(' qo'shamiz
    if (ochiq < n) {
        qavsYarat(natija + "(", ochiq + 1, yopiq, n);
    }

    // Yopiq qavslar ochiq qavslardan kam bo'lsa, ')' qo'shamiz
    if (yopiq < ochiq) {
        qavsYarat(natija + ")", ochiq, yopiq + 1, n);
    }
}

int main() {
    int n = 4;

    cout << "n = " << n << " uchun to'g'ri qavs ketma-ketliklari:\n\n";

    qavsYarat("", 0, 0, n);

    return 0;
}
