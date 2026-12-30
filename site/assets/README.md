# Imagens oficiais — FlushDecor
Objetos esperados no bucket público `flushdecor-products`:
- `sao-paulo/ambiente.webp` → fotografia original em ambiente.
- `sao-paulo/tecnico.webp` → prancha técnica oficial.
- `nordeste/ambiente.webp` → fotografia original em ambiente.
- `nordeste/tecnico.webp` → prancha técnica oficial.

Após o upload, registrar em `public.products` os URLs públicos correspondentes em `hero_image_url` e `technical_image_url`. O frontend lê esses campos e exibe as imagens sem novo deploy.
