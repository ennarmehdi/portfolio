/* Données du portfolio : modifie ici les statuts et les réalisations. */
window.BLOCS=['Patrimoine SI','Incidents / support','Présence en ligne','Mode projet','Service informatique','Dév. professionnel'];
window.REAL=[
 {t:'GLPI : ticketing et gestion de parc (GLPI / OCS)',c:'formation',b:[1,2,5]},
 {t:'XEILOS : sécurisation de l\'infrastructure et gestion des accès',c:'formation',b:[1,5]},
 {t:'Déploiement d\'agents de supervision et d\'antivirus',c:'formation',b:[1,5]},
 {t:'TP Proxmox 1 : cluster 3 nœuds, ZFS, réplication, HA, PBS',c:'formation',b:[1,5]},
 {t:'TP Proxmox 2 : les défenses (snapshot, protection, sauvegardes, clone)',c:'formation',b:[1,5]},
 {t:'Projet client MediaSchool : besoin, cahier des charges, benchmark',c:'formation',b:[1,4]},
 {t:'Iris Space : refonte du site de l\'école',c:'formation',b:[3,4]},
 {t:'Portfolio en ligne (ce site)',c:'formation',b:[3,6]},
 {t:'Veille technologique : ransomwares et IA',c:'formation',b:[6]},
 {t:'Durcissement d\'un Active Directory (GPO et habilitations)',c:'formation',b:[1,6]},
 {t:'Stage HGC : audit du parc et des accès',c:'stage',b:[1,4]},
 {t:'Stage HGC : réorganisation des habilitations (AD, NTFS)',c:'stage',b:[1,5]},
 {t:'Stage HGC : conformité RGPD et sensibilisation',c:'stage',b:[1,4,5]}
];
/* statuts : 'fait' | 'cours' | 'avenir' */
window.TP1=[
 ['Installer Proxmox VE sur les 3 nœuds','Réseau 10.203.73.0/24, passerelle et DNS 10.203.73.1, IP à partir de 10.203.73.20','fait'],
 ['Vérifier la connectivité et l\'heure','Ping, résolution DNS, synchronisation horaire (nécessaire au cluster)','fait'],
 ['Créer le cluster','Cluster « cluster-pve1 » : 3 nœuds visibles dans l\'interface','fait'],
 ['Stockage ZFS identique','Même nom de pool sur les 3 nœuds, stockage déclaré au niveau Datacenter (obligatoire pour la réplication)','fait'],
 ['VM de test','VM 100 « vm-test » sur pve1, disque sur le ZFS, installation de Debian, fichier témoin important.txt, snapshot','cours'],
 ['Réplication ZFS','Copier régulièrement le disque de la VM vers un autre nœud','avenir'],
 ['Haute disponibilité (HA)','Redémarrage automatique de la VM sur un autre nœud si pve1 tombe','avenir'],
 ['Installer PBS','Proxmox Backup Server sur la 4e machine, IP fixe, interface sur le port 8007, datastore dédié','avenir'],
 ['Brancher PBS au cluster','Déclarer PBS comme stockage de sauvegarde','avenir'],
 ['Sauvegardes planifiées et rétention','Planification et durée de conservation des sauvegardes','avenir'],
 ['Test de restauration','Restaurer la VM pour prouver que la sauvegarde est utilisable','avenir']
];
window.TP2=[
 ['L\'instantané','VM › Instantanés › Créer un instantané',null,'Photo de la VM : disque, configuration, et la RAM si elle est cochée. Permet de revenir en arrière en quelques secondes.'],
 ['La protection de la VM','VM › Options › Protection › Oui',null,'Interdit la suppression de la VM. Un essai de suppression est refusé (« protection mode enabled »).'],
 ['La sauvegarde locale et son bouclier','VM › Sauvegarde › Sauvegarder maintenant (stockage local, mode Instantané, ZSTD)',null,'vzdump crée un fichier .vma.zst pendant que la VM tourne. Le bouclier (Modifier la protection) empêche de supprimer la sauvegarde.'],
 ['La copie cachée','mkdir -p /root/secours && cp /var/lib/vz/dump/vzdump-qemu-<ID-VM>-*.vma.zst /root/secours/','cmd','Copie hors du stockage Proxmox : l\'interface ne la montre pas, elle survit à une erreur dans l\'interface.'],
 ['La copie sur l\'autre PVE','scp /var/lib/vz/dump/vzdump-qemu-<ID-VM>-*.vma.zst root@<autre-PVE>:/var/lib/vz/dump/','cmd','Copie par SSH vers un autre nœud : la sauvegarde survit à la perte d\'une machine.'],
 ['La copie renommée','cp …vzdump-qemu-<ID-VM>-<date>.vma.zst …vzdump-qemu-<numéro-libre>-<date>.vma.zst','cmd','Même fichier sous un autre numéro de VM : une deuxième ligne apparaît dans Sauvegardes.'],
 ['Le clone intégral','VM › Cloner › Clone intégral, nom « secours », stockage zfslocal',null,'Nouvelle VM indépendante : nouveau numéro, nouvelles adresses MAC, disque recopié en entier.']
];
window.STAGEOUTILS=[
 ['Active Directory (ADUC)','L\'annuaire central de l\'entreprise : comptes, groupes, ordinateurs, rangés en unités d\'organisation (UO).','J\'ai créé une UO par service (chantier, comptabilité, direction) pour que la structure reflète l\'entreprise.'],
 ['Groupes de sécurité','Un groupe regroupe des comptes pour leur donner des droits en une seule fois.','Chaque salarié n\'est membre que des groupes de son poste : on gère des groupes, pas des personnes.'],
 ['Droits NTFS','Les permissions (lecture, modification…) posées sur les dossiers du serveur de fichiers.','J\'ai restreint l\'accès aux dossiers clients selon le moindre privilège : seulement ce qui est nécessaire au poste.'],
 ['GPO (GPMC)','Une stratégie de groupe pousse des réglages sur tous les postes ou comptes d\'une UO.','J\'ai déployé une GPO de mots de passe plus robustes sur les postes du réseau ; gpupdate force l\'application.'],
 ['Registre RGPD','Document obligatoire qui liste les traitements de données personnelles : quoi, pourquoi, qui y accède, combien de temps.','J\'ai rédigé le registre pour les données clients (coordonnées, informations de chantier).']
];
window.VEILLE=[
 ['11 mars 2026','ANSSI : Panorama de la cybermenace 2025','Niveau de menace toujours élevé ; l\'IA générative peut accroître la sophistication des attaques.','https://cyber.gouv.fr/actualites/panorama-de-la-cybermenace-2025/'],
 ['4 févr. 2026','ANSSI : synthèse sur l\'IA générative face aux attaques','Les usages évoluent vite chez les attaquants comme chez les organisations : la menace doit être réévaluée régulièrement.','https://cyber.gouv.fr/actualites/synthese-de-la-menace-sur-lia-generative-face-aux-attaques-informatiques/'],
 ['2026','CERT-FR : état de la menace','Le ransomware semble reculer, alors que l\'exfiltration de données progresse nettement ; l\'IA intéresse les attaquants sans être une rupture totale.','https://cert.ssi.gouv.fr/cti/CERTFR-2026-CTI-003/'],
 ['2026','Infosecurity Magazine : bilan ransomware France 2025','128 attaques par ransomware en 2025 contre 141 en 2024, en partie grâce aux opérations des forces de l\'ordre (Endgame).','https://www.infosecurity-magazine.com/news/france-anssi-ransomware-attack/']
];
