"""scipy.stats ilk olasılık hesabında yüklenir. Dosyayı açıp tabloyu göstermek için gerekmez, tarayıcıda bekleme böyle kısalır."""


class _Stats:
    def __getattr__(self, ad):
        from scipy import stats as paket
        deger = getattr(paket, ad)
        setattr(self, ad, deger)
        return deger


stats = _Stats()
