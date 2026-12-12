"""Apply schema.sql. Safe to run more than once."""
import db


def main():
    count = db.migrate()
    print(f'migrated {count} statements')


if __name__ == '__main__':
    main()
